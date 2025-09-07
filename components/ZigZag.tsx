import React from "react";
import { View, Text, Image } from "react-native";
import { AppFeature } from "@/constants/AppSteps";
import { useTranslation } from "react-i18next";

export default function ZigZag({ step, index }: { step: AppFeature; index: number }) {
  const { t } = useTranslation();
  const isEven = index % 2 === 0;

  return (
    <View
      className={`flex-row items-center px-6 py-6 ${
        isEven ? "flex-row" : "flex-row-reverse"
      }`}
    >
      <Image source={step.image} className="w-16 h-16 mr-4" />
      <View className="flex-1">
        <Text className="text-white font-semibold text-lg">
          {t(step.titleKey)}
        </Text>
        <Text className="text-gray-400 text-sm mt-1">
          {t(step.descKey)}
        </Text>
      </View>
    </View>
  );
}
