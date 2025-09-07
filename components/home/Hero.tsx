import React, { use, useEffect, useRef, useState } from "react";
import { View, Text, TouchableOpacity, Pressable, Animated, StyleSheet, FlatList, SafeAreaView, Modal } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from "@expo/vector-icons";
import LogoWhite from "@/assets/images/svg/LogoWhite";
import { useTranslation } from "react-i18next";
import i18next, { languages } from "@/utils/i18n";
import { setItemAsync } from "expo-secure-store";
import { useT } from "@/constants/useT";

export default function Hero({ user }: { user: any }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;
  const { i18n } = useTranslation();
  const t = useT();
  const [visible, setVisible] = useState(false);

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

  const changeLng = (lng: any) => {
    i18next.changeLanguage(lng);
    //setItemAsync("user-language", lng);
    setVisible(false);
  };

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
        <View className="flex-row gap-4 space-x-4">
          {/* Language Picker */}
          <SafeAreaView>
            <Modal
              visible={visible}
              animationType="fade"
              transparent
              onRequestClose={() => setVisible(false)}
            >
              {/* Dark background overlay */}
              <Pressable
                className="flex-1 bg-black/40 justify-center items-center"
                onPress={() => setVisible(false)}
              >
                {/* Prevent closing when clicking inside */}
                <Pressable className="bg-background-light w-72 rounded-2xl shadow-2xl p-6" onPress={() => {}}>
                  {/* Header */}
                  <View className="flex-row justify-between items-center mb-4">
                    <Text className="text-lg font-bold text-white">🌐 Select Language</Text>
                    <TouchableOpacity onPress={() => setVisible(false)}>
                      <Ionicons name="close" size={24} color="gray" />
                    </TouchableOpacity>
                  </View>

                  {/* Language list */}
                  <FlatList
                    data={Object.keys(languages)}
                    keyExtractor={(item) => item}
                    renderItem={({ item }) => {
                      const label =
                        item === "en" ? "English" : item === "ara" ? "العربية" : item;
                      const isActive = i18n.language === item;
                      return (
                        <TouchableOpacity
                          onPress={() => {
                            changeLng(item);
                            setVisible(false);
                          }}
                          className={`px-4 py-3 rounded-lg mb-2 ${
                            isActive ? "bg-green-800" : "bg-background-lighter"
                          }`}
                        >
                          <Text
                            className={`text-base ${
                              isActive ? "text-green-500 font-semibold" : "text-white"
                            }`}
                          >
                            {label}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </Pressable>
              </Pressable>
            </Modal>

            {/* Language Icon */}
            <TouchableOpacity className="px-4" onPress={() => setVisible(true)}>
              <Ionicons name="language-outline" size={35} color="white" />
            </TouchableOpacity>
          </SafeAreaView>

          {/* Auth/Profile Button */}
          {!user ? (
            <Pressable onPress={() => router.push("/login")}>
              <Ionicons name="log-in" size={35} color="white" />
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push("/profile")}>
              <Ionicons name="person-circle-outline" size={35} color="white" />
            </Pressable>
          )}
        </View>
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
        <Text className="text-white text-lg text-center mt-2 font-medium">{t('tagline')}</Text>

        <View className="mt-8">
          <TouchableOpacity
            onPress={navigateToScan}
            className="bg-white rounded-full px-8 py-4 flex-row items-center justify-center"
            style={styles.scanButton}
          >
            <Animated.View style={{ transform: [{ scale: iconPulse }] }}>
              <Ionicons name="scan" size={24} color="#16a34a" />
            </Animated.View>
            <Text className="ml-2 text-[#16a34a] font-bold text-lg">{t('scanButton')}</Text>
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
