
import React from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { cards } from "@/constants/Cards";
import { useTranslation } from "react-i18next";

export default function Features({
  fadeAnim,
  translateYAnim,
}: any) {
  const { t } = useTranslation();

  return (
    <View className="relative overflow-hidden bg-[#080F0C] px-6 pb-12 pt-8">

      {/* Ambient background lighting */}
      <View
        pointerEvents="none"
        className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#16A765]/[0.06]"
      />

      <View
        pointerEvents="none"
        className="absolute -left-32 bottom-20 h-64 w-64 rounded-full bg-[#22C982]/[0.04]"
      />

      {/* Section introduction */}
      <View className="mb-7">
        <View className="mb-3 flex-row items-center gap-2">
          <View className="h-[2px] w-5 rounded-full bg-[#32D68B]" />

          <Text className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#42D88D]">
            {t("features.eyebrow", { defaultValue: "THE AKLEE EXPERIENCE" })}
          </Text>
        </View>

        <Text className="text-[27px] font-extrabold leading-[34px] tracking-[-0.8px] text-white">
          {t("features.title", { defaultValue: "Smarter choices," })}{"\n"}
          <Text className="text-[#42D88D]">
            {t("features.titleHighlight", { defaultValue: "every single day." })}
          </Text>
        </Text>

        <Text className="mt-3 max-w-[300px] text-[14px] leading-[22px] text-[#91A49A]">
          {t("features.subtitle", {
            defaultValue: "Discover the tools that help you understand your food and make better decisions.",
          })}
        </Text>
      </View>

      {/* Feature Cards */}
      <View className="gap-4">
        {cards.map((card, index) => (
          <Animated.View
            key={card.id}
            style={[
              styles.featureCard,
              {
                opacity: fadeAnim,
                transform: [{ translateY: translateYAnim }],
              },
            ]}
          >
            <View className="overflow-hidden rounded-[24px] border border-[#FFFFFF]/[0.07]">

              {/* Card background */}
              <LinearGradient
                colors={["#15251B", "#101B14", "#0D1711"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ padding: 20 }}
              >
                {/* Subtle decorative light */}
                <View
                  pointerEvents="none"
                  style={styles.cardGlow}
                />

                {/* Top row */}
                <View className="mb-5 flex-row items-center justify-between">

                  {/* Icon */}
                  <View className="h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-[18px] border border-[#42D88D]/20">
                    <LinearGradient
                      colors={["#205C3B", "#123D29", "#10291C"]}
                      style={StyleSheet.absoluteFill}
                    />

                    <MaterialCommunityIcons
                      name={
                        card.icon as keyof typeof MaterialCommunityIcons.glyphMap
                      }
                      size={27}
                      color="#65E7A5"
                    />
                  </View>

                  {/* Feature number */}
                  <View className="flex-row items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.035] px-3 py-1.5">
                    <Text className="text-[10px] font-bold tracking-[1.5px] text-[#6B8E79]">
                      {String(index + 1).padStart(2, "0")}
                    </Text>

                    <View className="h-1.5 w-1.5 rounded-full bg-[#32D68B]" />
                  </View>
                </View>

                {/* Content */}
                <Text className="text-[19px] font-bold tracking-[-0.3px] text-[#F4F8F5]">
                  {t(card.title)}
                </Text>

                <Text className="mt-2 text-[13px] leading-[21px] text-[#A0B1A5]">
                  {t(card.text)}
                </Text>

                {/* Bottom accent */}
                <View className="mt-5 h-[2px] w-10 overflow-hidden rounded-full bg-[#FFFFFF]/[0.07]">
                  <View className="h-full w-6 rounded-full bg-[#35D78B]" />
                </View>

              </LinearGradient>
            </View>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  featureCard: {
    shadowColor: "#22C982",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },

  cardGlow: {
    position: "absolute",
    top: -80,
    right: -70,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(50, 214, 139, 0.035)",
  },
});
