
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  Animated,
  FlatList,
  Modal,
} from "react-native";
import Svg, { Defs, RadialGradient, Stop, Circle } from "react-native-svg";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import LogoWhite from "@/assets/images/svg/LogoWhite";
import { useTranslation } from "react-i18next";
import i18next from "@/utils/i18n";
import { useT } from "@/constants/useT";
import { LanguageKey, languages } from "@/constants/Languages";
import { useTopGap } from "@/hooks/useTopGap";

export default function Hero({ user }: { user: any }) {
  const topGap = useTopGap();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(25)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  const { i18n } = useTranslation();
  const t = useT();

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.spring(translateYAnim, {
        toValue: 0,
        tension: 45,
        friction: 8,
        useNativeDriver: true,
      }),
    ]);

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, {
          toValue: 1.08,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(iconPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );

    entrance.start();
    pulse.start();

    return () => {
      entrance.stop();
      pulse.stop();
    };
  }, []);

  const changeLng = async (lng: LanguageKey) => {
    await i18next.changeLanguage(lng);
    setVisible(false);
  };

  const currentLanguage = i18n.language.split("-")[0];

  return (
    <View
      style={{ minHeight: 440 + Math.max(0, topGap - 48) }}
      className="relative overflow-hidden bg-[#080F0C]"
    >
      {/* Background */}
      <Svg
        style={{
          position: "absolute",
          top: -300,
          left: -300,
        }}
        width={700}
        height={700}
      >
        <Defs>
          <RadialGradient id="greenGlow">
            <Stop offset="0%" stopColor="#22C982" stopOpacity="0.2" />
            <Stop offset="60%" stopColor="#22C982" stopOpacity="0.05" />
            <Stop offset="100%" stopColor="#22C982" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx="300" cy="300" r="300" fill="url(#greenGlow)" />
      </Svg>

      {/* Ambient lighting */}
      <View
        pointerEvents="none"
        className="absolute -right-32 top-16 h-80 w-80 rounded-full bg-[#20C879]/10"
      />

      <View
        pointerEvents="none"
        className="absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-[#16A765]/10"
      />

      <View
        pointerEvents="none"
        className="absolute right-20 top-24 h-40 w-40 rounded-full border border-[#8EF2BF]/[0.07]"
      />

      {/* Header */}
      <View
        style={{ paddingTop: topGap }}
        className="z-10 flex-row items-center justify-between px-6 mb-12"
      >
        <View className="flex-row items-center">
          <LogoWhite w={39} h={39} />
        </View>

        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setVisible(true)}
            className="h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]"
          >
            <Ionicons
              name="language-outline"
              size={21}
              color="#D5E8DC"
            />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push(user ? "/profile" : "/login")}
            className="h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]"
          >
            <Ionicons
              name={user ? "person-outline" : "log-in-outline"}
              size={21}
              color="#D5E8DC"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateYAnim }],
        }}
        className="flex-1 items-center justify-center px-7 pb-5"
      >
        {/* Eyebrow */}
        <View className="mb-5 flex-row items-center gap-2 rounded-full border border-[#32D68B]/20 bg-[#32D68B]/[0.08] px-4 py-2">
          <View className="h-2 w-2 rounded-full bg-[#42E69A]" />
          <Text className="text-[10px] font-bold uppercase tracking-[2px] text-[#8EF2BF]">
            {t("hero.eyebrow", { defaultValue: "AI FOOD INTELLIGENCE" })}
          </Text>
        </View>

        {/* Brand */}
        <Text className="text-center text-[64px] font-black tracking-[-3px] text-white">
          Aklee
          <Text className="text-[#42D68B]">.</Text>
        </Text>

        <View className="mt-2 h-1 w-10 rounded-full bg-[#42D68B]" />

        <Text className="mt-5 max-w-[290px] text-center text-[15px] font-medium leading-6 text-[#A8BDB0]">
          {t("tagline")}
        </Text>

        {/* Scan CTA */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push("/scan")}
          className="mt-9 w-full max-w-[320px] overflow-hidden rounded-[23px]"
          style={{
            shadowColor: "#22C982",
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.22,
            shadowRadius: 20,
            elevation: 8,
          }}
        >
          <LinearGradient
            colors={["#36DC91", "#19B96F", "#10965A"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="h-[68px] flex-row items-center px-4"
          >
            <View className="h-11 w-11 items-center justify-center rounded-2xl bg-black/10">
              <Animated.View
                style={{ transform: [{ scale: iconPulse }] }}
              >
                <Ionicons
                  name="scan-outline"
                  size={25}
                  color="#FFFFFF"
                />
              </Animated.View>
            </View>

            <View className="ml-4 flex-1">
              <Text className="text-[16px] font-extrabold tracking-wide text-[#052B19]">
                {t("scanButton")}
              </Text>
              <Text className="mt-0.5 text-[10px] font-medium text-[#073C25]/75">
                {t("hero.scanSubtitle", { defaultValue: "Discover what's in your food" })}
              </Text>
            </View>

            <View className="h-9 w-9 items-center justify-center rounded-xl bg-black/10">
              <Ionicons
                name="arrow-forward"
                size={19}
                color="#FFFFFF"
              />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Bottom Indicator */}
        <View className="mt-8 flex-row items-center gap-2">
          <View className="h-1 w-1 rounded-full bg-white/30" />
          <View className="h-1 w-7 rounded-full bg-[#42D88D]" />
          <View className="h-1 w-1 rounded-full bg-white/30" />
        </View>
      </Animated.View>

      {/* Language Modal */}
      <Modal
        visible={visible}
        animationType="fade"
        transparent
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          onPress={() => setVisible(false)}
          className="flex-1 items-center justify-center bg-black/75 px-6"
        >
          <Pressable
            onPress={() => {}}
            className="w-full max-w-[390px] rounded-[28px] border border-white/10 bg-[#101B14] p-6"
          >
            {/* Modal Header */}
            <View className="mb-6 flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-[#22C982]/10">
                  <Ionicons
                    name="globe-outline"
                    size={23}
                    color="#42D88D"
                  />
                </View>

                <View>
                  <Text className="text-[17px] font-extrabold text-white">
                    {t("languageModal.title", { defaultValue: "Select Language" })}
                  </Text>
                  <Text className="mt-1 text-[11px] text-[#8DA296]">
                    {t("languageModal.subtitle", { defaultValue: "Choose your preferred language" })}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => setVisible(false)}
                className="h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06]"
              >
                <Ionicons
                  name="close"
                  size={20}
                  color="#A5B5AA"
                />
              </TouchableOpacity>
            </View>

            {/* Languages */}
            <FlatList
              data={Object.keys(languages) as LanguageKey[]}
              keyExtractor={(item) => item}
              showsVerticalScrollIndicator={false}
              style={{ flexGrow: 0 }}
              renderItem={({ item }) => {
                const label = languages[item].name;
                const isActive = currentLanguage === item;

                return (
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => changeLng(item)}
                    className={`mb-2 min-h-[54px] flex-row items-center justify-between rounded-2xl border px-4 ${
                      isActive
                        ? "border-[#22C982]/40 bg-[#22C982]/10"
                        : "border-white/[0.04] bg-white/[0.035]"
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        isActive
                          ? "font-bold text-[#42D88D]"
                          : "font-medium text-[#C0CEC4]"
                      }`}
                    >
                      {label}
                    </Text>

                    {isActive && (
                      <Ionicons
                        name="checkmark-circle"
                        size={21}
                        color="#42D88D"
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
