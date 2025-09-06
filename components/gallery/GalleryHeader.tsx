import React from "react";
import { View, Text } from "react-native";

export default function GalleryHeader() {
  return (
    <View className="items-center mb-10">
      <Text className="text-white text-4xl font-bold mb-1">NutriScan</Text>
      <Text className="text-gray-400 text-sm">Analyze nutrition labels with AI</Text>
    </View>
  );
}
