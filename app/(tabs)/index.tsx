import React, { useContext, useRef, useEffect } from 'react';
import { 
  StyleSheet, 
  Platform, 
  Text, 
  ScrollView, 
  TouchableOpacity,
  Animated,
  Dimensions,
  View,
  Pressable
} from 'react-native';
import { router } from 'expo-router';
import authContext from '@/contexts/authContext';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons, Ionicons, FontAwesome5 } from '@expo/vector-icons';
import CardContainer from '@/components/Card';
import { cards } from '@/constants/Cards';
import { Image } from 'expo-image';
import LogoWhite from '@/assets/images/svg/LogoWhite';
import { AppFeature, appFeatures } from '@/constants/AppSteps';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const ZigZag = ({ step, index }: { step: AppFeature, index: number }) => {
    const isEven = index % 2 === 0;

    return (
      <View
        className="w-full px-6 mb-12"
        style={{
          flexDirection: isEven ? 'row' : 'row-reverse',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 24,
        }}
      >
        {/* Image */}
        <View className="w-32 h-64 rounded-2xl overflow-hidden bg-background-light border border-background-lighter shadow-lg">
          {step.image ? (
            <>
              <Image
                source={step.image}
                style={{ width: '100%', height: '100%' }}
                contentFit="cover"
                onError={() => console.error(`Failed to load image for step: ${step.title}`)}
              />
              {/* Dark overlay */}
              <LinearGradient
                colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.6)']}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: '40%',
                }}
              />
            </>
          ) : (
            <View
              style={{
                width: '100%',
                height: '100%',
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: '#1e293b',
              }}
            >
              <Ionicons name="image" size={24} color="#64748b" />
              <Text style={{ color: '#64748b', fontSize: 10 }}>No Image</Text>
            </View>
          )}
        </View>

        {/* Text */}
        <View style={{ flex: 1 }}>
          <View className="flex-row items-center mb-2">
            <View className="bg-primary/25 aspect-square w-8 rounded-full items-center justify-center mr-3">
              <Text className="text-primary font-bold text-sm">{index + 1}</Text>
            </View>
            <Text className="text-white w-56 text-xl font-bold">{step.title}</Text>
          </View>
          <Text className="text-gray-400 text-sm leading-relaxed">{step.description}</Text>
        </View>
      </View>
    );
  };

  const auth = useContext(authContext);
  if (!auth) return null;

  const { user } = auth;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      })
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(iconPulse, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

  const navigateToScan = () => {
    router.push('/scan');
  };

  return (
    <ScrollView className="flex-1 bg-background-base" showsVerticalScrollIndicator={false}>
      {/* Hero Section */}
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={['#7defbd', '#54C392', '#11a765']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientBackground}
        />

        <View className="mt-8 py-6 px-6 flex-row justify-between items-center">
          <LogoWhite w={35} h={35} />
          {!user ? (
            <Pressable onPress={() => router.push('/login')}>
              <Ionicons name="log-in" size={38} color="white" />
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push('/profile')}>
              <Ionicons name="person-circle-outline" size={38} color="white" />
            </Pressable>
          )}
        </View>

        {/* Decorative nutrition-related elements */}
        <View style={styles.decorativeElements}>
          <Animated.View style={[styles.decorIcon, { top: '20%', left: '10%', opacity: 0.7 }]}>
            <FontAwesome5 name="apple-alt" size={32} color="rgba(255,255,255,0.6)" />
          </Animated.View>
          <Animated.View style={[styles.decorIcon, { top: '15%', right: '15%', opacity: 0.5 }]}>
            <MaterialCommunityIcons name="food-apple" size={40} color="rgba(255,255,255,0.5)" />
          </Animated.View>
          <Animated.View style={[styles.decorIcon, { bottom: '30%', left: '20%', opacity: 0.6 }]}>
            <MaterialCommunityIcons name="nutrition" size={36} color="rgba(255,255,255,0.6)" />
          </Animated.View>
          <Animated.View style={[styles.decorIcon, { bottom: '35%', right: '18%', opacity: 0.7 }]}>
            <Ionicons name="scan-outline" size={38} color="rgba(255,255,255,0.5)" />
          </Animated.View>
        </View>

        {/* Main content with animations */}
        <Animated.View 
          style={[styles.heroContent, { opacity: fadeAnim, transform: [{ translateY: translateYAnim }] }]}
        >
          <Text className="text-white text-8xl font-extrabold text-center" style={styles.titleText}>Aklee</Text>
          <Text className="text-white text-lg text-center mt-2 font-medium">
            Decode Nutrition Labels with AI
          </Text>
          
          <View className="mt-8">
            <TouchableOpacity 
              onPress={navigateToScan}
              className="bg-white rounded-full px-8 py-4 flex-row items-center justify-center"
              style={styles.scanButton}
            >
              <Animated.View style={{ transform: [{ scale: iconPulse }] }}>
                <Ionicons name="scan" size={24} color="#16a34a" />
              </Animated.View>
              <Text className="ml-2 text-[#16a34a] font-bold text-lg">Scan Label</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>

      {/* Features section */}
      <View className="px-6 py-8">
        <View className="space-y-4">
          {cards.map((card) => (
            <Animated.View 
              key={card.id} 
              style={[styles.featureCard, { opacity: fadeAnim, transform: [{ translateY: translateYAnim }] }]}
            >
              <View className="bg-background-light p-6 rounded-2xl border border-background-lighter shadow-lg">
                <View className="flex-row items-center mb-4">
                  <View className="bg-primary/25 p-3 rounded-lg">
                    <MaterialCommunityIcons 
                      name={card.icon as keyof typeof MaterialCommunityIcons.glyphMap} 
                      size={24} 
                      color="#10b981" 
                    />
                  </View>
                  <View className="ml-3">
                    <Text className="text-white text-xl font-bold">{card.title}</Text>
                  </View>
                </View>
                <Text className="text-gray-300 text-base">
                  {card.text}
                </Text>
              </View>
            </Animated.View>
          ))}
        </View>
      </View>

      {/* How It Works section */}
      <View className="mb-12 py-8 bg-background-light rounded-t-3xl">
        <View className="px-6">
          <Text className="text-white text-2xl font-bold mb-2 text-center">
            How It Works
          </Text>
          <Text className="text-gray-400 text-center mb-8">
            Simple steps to decode your nutrition
          </Text>
        </View>
        
        {appFeatures.map((feature, index) => (
          <View key={index} className="w-full">
            <ZigZag step={feature} index={index} />
          </View>
        ))}
      </View>

      {/* CTA Section */}
      <View className="px-6 py-12 mb-20 bg-background-base">
        <View className="bg-background-light rounded-2xl p-8 items-center border border-background-lighter shadow-xl">
          <View className="bg-primary/25 p-4 rounded-full mb-4">
            <Ionicons name="scan-outline" size={32} color="#10b981" />
          </View>
          <Text className="text-white text-xl font-bold mb-2 text-center">
            Ready to scan your first product?
          </Text>
          <Text className="text-gray-400 text-center mb-6">
            Discover what's really in your food
          </Text>
          <TouchableOpacity 
            onPress={navigateToScan}
            className="bg-primary rounded-full px-8 py-3 flex-row items-center justify-center shadow"
            activeOpacity={0.9}
          >
            <Ionicons name="scan" size={20} color="white" />
            <Text className="ml-2 text-white font-bold">Start Scanning</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  glowingElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  glowingDot: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    filter: 'blur(40px)',
  },
  featureCard: {
    marginBottom: 12,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  heroContainer: {
    position: 'relative',
    height: 400,
    overflow: 'hidden'
  },
  decorativeElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  decorIcon: {
    position: 'absolute',
  },
  heroContent: {
    paddingBottom: 50,
    paddingTop: 50,
    paddingHorizontal: 24,
    alignItems: 'center',
    zIndex: 10,
  },
  titleText: {
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  scanButton: {
    elevation: 8,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  wavePattern: {
    width: '100%',
    height: '100%',
    opacity: 0.8,
    tintColor: '#2563EB',
  }
});