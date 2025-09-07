import { useT } from "@/constants/useT";
import React from "react";
import { View, Text } from "react-native";

export default function GalleryHeader() {
  const t = useT();
  return (
    <View className="items-center mb-10">
      <Text className="text-white text-4xl font-bold mb-1">NutriScan</Text>
      <Text className="text-gray-400 text-sm">{t("galleryHeader.subtitle")}</Text>
    </View>
  );
}
