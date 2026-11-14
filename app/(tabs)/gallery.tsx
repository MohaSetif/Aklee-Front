import React, { useState, useEffect, useCallback, useRef } from "react";
import { View, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Text, Alert, Animated, Easing } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { extractNutritionData, fetchNutriscore, formatNutritionLabel } from "@/utils/actions";
import { NutrientKey, NutritionData, NutriScoreResult } from "@/constants/nutrition";
import { useToast } from "@/contexts/toastContext";

// Components
import GalleryHeader from "@/components/gallery/GalleryHeader";
import ImagePickerSection from "@/components/gallery/ImagePickerSection";
import EditForm from "@/components/gallery/EditForm";
import NutriScoreResults from "@/components/gallery/NutriScoreResults";
import LoadingOverlay from "@/components/gallery/LoadingOverlay";
import HowItWorks from "@/components/gallery/HowItWorks";
import { useT } from "@/constants/useT";
import { useTopGap } from "@/hooks/useTopGap";

export default function Gallery() {
  const topGap = useTopGap();
  const scrollViewRef = useRef<ScrollView>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [processingStage, setProcessingStage] = useState<string | null>(null);
  const [nutritionData, setNutritionData] = useState<Partial<NutritionData>>({});
  const [editableNutritionData, setEditableNutritionData] = useState<Partial<NutritionData>>({});
  const [nutriScoreResult, setNutriScoreResult] = useState<NutriScoreResult | null>(null);
  const [trueScore, setTrueScore] = useState<string | null>(null);
  const [showEditForm, setShowEditForm] = useState(false);
  const { showToast } = useToast();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    if (nutriScoreResult && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [nutriScoreResult]);

  useEffect(() => {
    if (nutriScoreResult) {
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1, duration: 500, easing: Easing.elastic(1), useNativeDriver: true })
      ]).start();
    } else {
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.9);
    }
  }, [nutriScoreResult]);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(t("gallery.permissionRequiredTitle"), t("gallery.permissionRequiredMessage"));
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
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
      Alert.alert(t("gallery.noImageAlertTitle"), t("gallery.noImageAlertMessage"));
      return;
    }

    setLoading(true);
    setProcessingStage(t('loading.analyzingImage'));

    try {
      const response = await extractNutritionData(selectedImage);
      if (response.success) {
        setNutritionData(response.data);
        setEditableNutritionData({ ...response.data });
        setShowEditForm(true);
      } else {
        showToast({ text: response.message, status: 400 });
      }
    } catch {
      showToast({ text: t("gallery.errorProcessImage"), status: 500 });
    } finally {
      setLoading(false);
      setProcessingStage(null);
    }
  }, [selectedImage]);

  const calculateScore = useCallback(async () => {
    setLoading(true);
    setProcessingStage(t("gallery.calculatingScore"));
    try {
      const result = await fetchNutriscore(editableNutritionData);
      const nutritionLabel = formatNutritionLabel(
        Object.fromEntries(
          Object.entries(editableNutritionData).map(([key, value]) => [key, value?.toString() ?? ""])
        )
      );
      const uppercaseScore = result.nutriscore?.toUpperCase() || null;

      setTrueScore(uppercaseScore);
      setNutriScoreResult({ ...result, nutrition: nutritionLabel });
      setShowEditForm(false);
    } catch {
      showToast({ text: t("gallery.errorCalculateScore"), status: 400 });
    } finally {
      setLoading(false);
      setProcessingStage(null);
    }
  }, [editableNutritionData]);

  const updateNutrientValue = (key: NutrientKey, value: string) => {
    setEditableNutritionData(prev => ({ ...prev, [key]: value.replace(/[^0-9.]/g, "") }));
  };

  const t = useT();

  return (
    <View className="flex-1 bg-background-base">
      <KeyboardAvoidingView className="flex-1" behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <View className="flex-1 px-5" style={{ paddingTop: topGap }}>
          {loading && <LoadingOverlay processingStage={processingStage} />}
          <ScrollView ref={scrollViewRef} contentContainerStyle={{ paddingBottom: 60 }} showsVerticalScrollIndicator={false}>
            <GalleryHeader />

            <ImagePickerSection selectedImage={selectedImage} onPickImage={pickImage} onRemoveImage={() => setSelectedImage(null)} />

            {selectedImage && !showEditForm && !nutriScoreResult && (
              <TouchableOpacity onPress={processImage} className="mb-8 bg-primary py-4 px-6 rounded-xl items-center shadow-lg">
                <Text className="text-white font-bold text-lg">{t('gallery.analyzeButton')}</Text>
              </TouchableOpacity>
            )}

            {showEditForm && (
              <EditForm editableNutritionData={editableNutritionData} updateNutrientValue={updateNutrientValue} calculateScore={calculateScore} />
            )}

            {nutriScoreResult && (
              <NutriScoreResults nutrients={editableNutritionData} fadeAnim={fadeAnim} scaleAnim={scaleAnim} trueScore={trueScore} resetStates={resetStates} />
            )}

            {!selectedImage && <HowItWorks />}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
