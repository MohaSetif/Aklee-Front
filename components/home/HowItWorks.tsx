import React from "react";
import { View, Text } from "react-native";
import ZigZag from "./ZigZag";
import { appFeatures } from "@/constants/AppSteps";
import { useTranslation } from "react-i18next";

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <View className="mb-12 py-8 bg-background-light rounded-t-3xl">
      <View className="px-6">
        <Text className="text-white text-2xl font-bold mb-2 text-center">
          {t("howItWorks.title")}
        </Text>
        <Text className="text-gray-400 text-center mb-8">
          {t("howItWorks.subtitle")}
        </Text>
      </View>

      {appFeatures.map((feature, index) => (
        <View key={index} className="w-full">
          <ZigZag step={feature} index={index} />
        </View>
      ))}
    </View>
  );
}
