import React from "react";
import { View, Text } from "react-native";
import GalaxyLoader from "@/components/GalaxyLoader"; // adjust path
import { useTranslation } from "react-i18next";

export default function LoadingOverlay({
  processingStage,
}: {
  processingStage: string | null;
}) {
  const { t } = useTranslation();

  return (
    <View className="absolute inset-0 bg-black/70 z-50 items-center justify-center">
      <View className="p-8 bg-background-dark rounded-2xl items-center shadow-xl">
        <GalaxyLoader color="#54C392" size={68} />
        <Text className="text-white text-lg mt-5 font-medium">
          {processingStage || t("loading.processing", { defaultValue: "Processing..." })}
        </Text>
      </View>
    </View>
  );
}