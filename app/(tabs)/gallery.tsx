import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing,
  Image,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons, FontAwesome, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { extractNutritionData, fetchNutriscore, formatNutritionLabel } from '@/utils/actions';
import { getGradeColor, GRADE_DETAILS, NUTRIENT_MAPPING, NutrientKey, NutriScoreResult, NutritionData } from '@/constants/nutrition';
import { useToast } from '@/contexts/toastContext';

// Main Component
const Gallery = () => {
  // Refs
  const scrollViewRef = useRef<ScrollView>(null);
  
  // State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState<string | null>(null);
  const [nutritionData, setNutritionData] = useState<Partial<NutritionData>>({});
  const [editableNutritionData, setEditableNutritionData] = useState<Partial<NutritionData>>({});
  const [nutriScoreResult, setNutriScoreResult] = useState<NutriScoreResult | null>(null);
  const [trueScore, setTrueScore] = useState<string | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const { showToast } = useToast();
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // Scroll to top when results are shown
  useEffect(() => {
    if (nutriScoreResult && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [nutriScoreResult]);

  // Animation effects
  useEffect(() => {
    if (nutriScoreResult) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 500,
          easing: Easing.elastic(1),
          useNativeDriver: true,
        })
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.9);
    }
  }, [nutriScoreResult]);

  // Handlers
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'We need access to your photos to select an image');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
      resetStates();
    }
  };

  const resetStates = () => {
    setNutritionData({});
    setEditableNutritionData({});
    setNutriScoreResult(null);
    setShowEditForm(false);
    setTrueScore(null);
  };

  const processImage = useCallback(async () => {
    if (!selectedImage) {
      Alert.alert('No Image Selected', 'Please select an image first.');
      return;
    }

    setLoading(true);
    setProcessingStage('Analyzing image...');

    try {
      const response = await extractNutritionData(selectedImage);
      if (response.success) {
        setNutritionData(response.data);
        setEditableNutritionData({ ...response.data });
        setShowEditForm(true);
      } else {
        showToast({ text: response.message, status: 400 });
      }
    } catch (error) {
      showToast({ text: 'Failed to process image.', status: error.response?.status || 500 });
    } finally {
      setLoading(false);
      setProcessingStage(null);
    }
  }, [selectedImage]);

  const calculateScore = useCallback(async () => {
    setLoading(true);
    setProcessingStage('Calculating nutrition score...');

    try {
      const result = await fetchNutriscore(editableNutritionData);
      const nutritionLabel = formatNutritionLabel(editableNutritionData);
      const uppercaseScore = result.nutriscore?.toUpperCase() || null;
      // console.log('Nutri-Score Result:', result);

      setTrueScore(uppercaseScore);
      setNutriScoreResult({ ...result, nutrition: nutritionLabel });
      setShowEditForm(false);
    } catch (error) {
      showToast({ text: 'Failed to calculate score.', status: 400 });
    } finally {
      setLoading(false);
      setProcessingStage(null);
    }
  }, [editableNutritionData]);

  const updateNutrientValue = (key: NutrientKey, value: string) => {
    setEditableNutritionData(prev => ({
      ...prev,
      [key]: value.replace(/[^0-9.]/g, ''),
    }));
  };

  // Sub-components
  const LoadingOverlay = () => (
    <View className="absolute inset-0 bg-black/70 z-50 items-center justify-center">
      <View className="p-8 bg-background-dark rounded-2xl items-center shadow-xl">
        <ActivityIndicator size="large" color="#54C392" />
        <Text className="text-white text-lg mt-4 font-medium">
          {processingStage || 'Processing...'}
        </Text>
      </View>
    </View>
  );

  const NutrientBar = ({ nutrientKey }: { nutrientKey: NutrientKey }) => {
    const value = editableNutritionData[nutrientKey] || 0;
    const { icon, display, maxValue, unit } = NUTRIENT_MAPPING[nutrientKey];
    const percentage = Math.min((Number(value) / maxValue) * 100, 100);

    const getColor = (value: number) => {
      const hue = ((1 - value) * 120).toString(10);
      return `hsl(${hue},50%,50%)`;
    };

    return (
      <View className="mb-4">
        <View className="flex-row items-center justify-between mb-1">
          <View className="flex-row items-center">
            <View className="mr-3">
              {icon}
            </View>
            <Text className="text-gray-300 font-medium">{display}</Text>
          </View>
          <Text className="text-white font-medium">
            {value} {unit}
          </Text>
        </View>
        <View className="h-2 bg-background-lighter rounded-full overflow-hidden">
          <View 
            className="h-full rounded-full" 
            style={{
              width: `${percentage}%`,
              backgroundColor: getColor(percentage/100),
            }}
          />
        </View>
      </View>
    );
  };

  const NutrientBars = () => {
    if (!nutriScoreResult || !editableNutritionData) return null;

    return (
      <View className="w-full mt-8 bg-background-light rounded-xl p-5">
        <Text className="text-white text-xl font-bold mb-4">Nutrition Breakdown</Text>
        {(Object.keys(NUTRIENT_MAPPING) as NutrientKey[]).map(key => (
          <NutrientBar key={key} nutrientKey={key} />
        ))}
      </View>
    );
  };

  const GradeBadge = ({ grade }: { grade: string | null }) => {
    if (!grade) return null;
    
    const upperGrade = grade.toUpperCase();
    const colorInfo = getGradeColor(upperGrade);
    const description = GRADE_DETAILS[upperGrade] || '';
    const pulseAnim = useRef(new Animated.Value(1)).current;
    
    useEffect(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          })
        ])
      ).start();
    }, []);

    return (
      <View className="items-center justify-center w-full">
        <Animated.View
          style={{ 
            transform: [{ scale: pulseAnim }],
            shadowColor: colorInfo.primary,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.5,
            shadowRadius: 10,
            elevation: 6,
          }}
        >
          <LinearGradient
            colors={colorInfo.gradient}
            className="w-32 h-32 rounded-full items-center justify-center shadow-2xl"
          >
            <Text className="text-white text-7xl font-bold" style={{ textAlign: 'center' }}>
              {upperGrade}
            </Text>
          </LinearGradient>
        </Animated.View>
        <Text className="text-white text-xl font-medium mt-6 text-center">
          {description}
        </Text>
      </View>
    );
  };

  const HowItWorks = () => (
    <View className="mt-8 bg-background-light p-6 rounded-2xl">
      <Text className="text-white font-bold text-xl mb-4">How It Works</Text>
      <View className="space-y-12">
        {[
          { step: 1, text: 'Select an image of a nutrition label' },
          { step: 2, text: 'Verify or edit the detected nutritional values' },
          { step: 3, text: 'Get your Nutri-Score rating instantly' },
        ].map((item) => (
          <View key={item.step} className="flex-row items-center">
            <View className="bg-primary w-10 h-10 rounded-full items-center justify-center mr-4">
              <Text className="text-white font-bold text-lg">{item.step}</Text>
            </View>
            <Text className="text-gray-300 flex-1 text-base">{item.text}</Text>
          </View>
        ))}
      </View>
    </View>
  );

  // Main Render
  return (
    <View className="flex-1 bg-background-base">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <View className="flex-1 px-5 py-8 mt-12">
          {loading && <LoadingOverlay />}

          <ScrollView 
            ref={scrollViewRef}
            contentContainerStyle={{ paddingBottom: 40 }}
            showsVerticalScrollIndicator={false}
            className="flex-1"
          >
            <View className="items-center mb-10">
              <Text className="text-white text-4xl font-bold mb-1">NutriScan</Text>
              <Text className="text-gray-400 text-sm">Analyze nutrition labels with AI</Text>
            </View>

            {selectedImage ? (
              <View className="mb-8 rounded-2xl overflow-hidden border-2 border-gray-700 relative">
                <Image
                  source={{ uri: selectedImage }}
                  style={{ width: '100%', height: 300 }}
                  resizeMode="cover"
                />
                <TouchableOpacity 
                  className="absolute top-3 right-3 bg-red-500/90 rounded-full p-2 h-10 w-10 justify-center items-center"
                  onPress={() => setSelectedImage(null)}
                >
                  <Text className="text-white font-bold">✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="items-center justify-center bg-background-dark h-72 rounded-2xl mb-8 border border-gray-600">
                <Text className="text-gray-400 mb-4 text-lg">No image selected</Text>
                <TouchableOpacity
                  className="bg-background-dark border-2 border-primary py-3 px-8 rounded-xl items-center"
                  onPress={pickImage}
                >
                  <Text className="text-primary font-semibold text-lg">Select Image</Text>
                </TouchableOpacity>
              </View>
            )}

            {selectedImage && !showEditForm && !nutriScoreResult && (
              <TouchableOpacity
                onPress={processImage}
                className="mb-8 bg-primary py-4 px-6 rounded-xl items-center shadow-lg"
              >
                <Text className="text-white font-bold text-lg">Analyze Nutrition Label</Text>
              </TouchableOpacity>
            )}

            {showEditForm && (
              <View className="bg-background-light rounded-2xl p-6 mb-8">
                <Text className="text-white text-2xl font-bold mb-6">Edit Nutritional Values</Text>
                {(Object.keys(NUTRIENT_MAPPING) as NutrientKey[]).map(key => (
                  <View key={key} className="flex-row justify-between items-center py-4 border-b border-gray-700 last:border-b-0">
                    <View className="flex-row items-center">
                      <View className="mr-3">
                        {NUTRIENT_MAPPING[key].icon}
                      </View>
                      <Text className="text-white/90 font-medium text-base">
                        {NUTRIENT_MAPPING[key].display}
                      </Text>
                    </View>
                    <TextInput
                      className="bg-background-lighter text-white px-4 py-3 rounded-lg w-24 text-right font-medium text-base"
                      value={editableNutritionData[key]?.toString() || ''}
                      keyboardType="numeric"
                      onChangeText={(value) => updateNutrientValue(key, value)}
                      placeholder="0"
                      placeholderTextColor="#71717a"
                    />
                  </View>
                ))}
                <TouchableOpacity
                  className="mt-8 py-4 rounded-xl items-center shadow-lg bg-primary"
                  onPress={calculateScore}
                >
                  <Text className="text-white font-bold text-lg">Calculate Nutri-Score</Text>
                </TouchableOpacity>
              </View>
            )}

            {nutriScoreResult && (
              <Animated.View 
                className="items-center mt-2 mb-8"
                style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}
              >
                <Text className="text-white text-2xl font-bold mb-6">Nutri-Score Result</Text>
                <GradeBadge grade={trueScore} />
                <Text className="text-gray-400 mt-8 px-6 text-center text-base leading-6">
                  The Nutri-Score rates food products on a scale from A (healthiest) to E (least healthy) based on nutritional content.
                </Text>
                <TouchableOpacity
                  className="mt-10 bg-primary py-4 px-8 rounded-xl items-center shadow-lg"
                  onPress={resetStates}
                >
                  <Text className="text-white font-bold text-lg">Scan Another Product</Text>
                </TouchableOpacity>
                <NutrientBars />
              </Animated.View>
            )}

            {!selectedImage && <HowItWorks />}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default Gallery;