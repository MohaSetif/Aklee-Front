import React, { useEffect, useRef } from "react";
import { View, Text, TouchableOpacity, Pressable, Animated, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import LogoWhite from "@/assets/images/svg/LogoWhite";

export default function Hero({ user }: { user: any }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(translateYAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, { toValue: 1.15, duration: 1000, useNativeDriver: true }),
        Animated.timing(iconPulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const navigateToScan = () => router.push("/scan");

  return (
    <View style={styles.heroContainer}>
      <LinearGradient
        colors={["#7defbd", "#54C392", "#11a765"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBackground}
      />

      {/* Top Bar */}
      <View className="mt-8 py-6 px-6 flex-row justify-between items-center">
        <LogoWhite w={35} h={35} />
        {!user ? (
          <Pressable onPress={() => router.push("/login")}>
            <Ionicons name="log-in" size={38} color="white" />
          </Pressable>
        ) : (
          <Pressable onPress={() => router.push("/profile")}>
            <Ionicons name="person-circle-outline" size={38} color="white" />
          </Pressable>
        )}
      </View>

      {/* Decorative Icons */}
      <View style={styles.decorativeElements}>
        <Animated.View style={[styles.decorIcon, { top: "20%", left: "10%", opacity: 0.7 }]}>
          <FontAwesome5 name="apple-alt" size={32} color="rgba(255,255,255,0.6)" />
        </Animated.View>
        <Animated.View style={[styles.decorIcon, { top: "15%", right: "15%", opacity: 0.5 }]}>
          <MaterialCommunityIcons name="food-apple" size={40} color="rgba(255,255,255,0.5)" />
        </Animated.View>
        <Animated.View style={[styles.decorIcon, { bottom: "30%", left: "20%", opacity: 0.6 }]}>
          <MaterialCommunityIcons name="nutrition" size={36} color="rgba(255,255,255,0.6)" />
        </Animated.View>
        <Animated.View style={[styles.decorIcon, { bottom: "35%", right: "18%", opacity: 0.7 }]}>
          <Ionicons name="scan-outline" size={38} color="rgba(255,255,255,0.5)" />
        </Animated.View>
      </View>

      {/* Hero Content */}
      <Animated.View style={[styles.heroContent, { opacity: fadeAnim, transform: [{ translateY: translateYAnim }] }]}>
        <Text className="text-white text-8xl font-extrabold text-center">Aklee</Text>
        <Text className="text-white text-lg text-center mt-2 font-medium">Decode Nutrition Labels with AI</Text>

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
  );
}

const styles = StyleSheet.create({
  gradientBackground: { ...StyleSheet.absoluteFillObject },
  heroContainer: { position: "relative", height: 400, overflow: "hidden" },
  decorativeElements: { ...StyleSheet.absoluteFillObject },
  decorIcon: { position: "absolute" },
  heroContent: { paddingVertical: 50, paddingHorizontal: 24, alignItems: "center", zIndex: 10 },
  scanButton: {
    elevation: 8,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
});
