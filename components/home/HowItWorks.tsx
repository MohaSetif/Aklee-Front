
import React from "react";
import { View, Text } from "react-native";
import ZigZag from "./ZigZag";
import { appFeatures } from "@/constants/AppSteps";
import { useTranslation } from "react-i18next";

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <View className="px-0 py-12 bg-[#080F0C]">
      {/* Section heading */}
      <View className="px-6 mb-10 items-center">
        <View className="flex-row items-center mb-4">
          <View className="h-[1px] w-8 bg-emerald-500/50" />
          <Text className="mx-3 text-emerald-400 text-[10px] font-bold tracking-[3px]">
            HOW IT WORKS
          </Text>
          <View className="h-[1px] w-8 bg-emerald-500/50" />
        </View>

        <Text className="text-white text-3xl font-extrabold text-center tracking-tight mb-3">
          {t("howItWorks.title")}
        </Text>

        <Text className="text-[#91A49A] text-sm text-center leading-6 max-w-[300px]">
          {t("howItWorks.subtitle")}
        </Text>

        {/* Decorative accent */}
        <View className="mt-6 w-12 h-1 rounded-full bg-emerald-400/80" />
      </View>

      {/* Steps */}
      <View className="gap-5">
        {appFeatures.map((feature, index) => (
          <ZigZag
            key={index}
            step={feature}
            index={index}
          />
        ))}
      </View>
    </View>
  );
}
