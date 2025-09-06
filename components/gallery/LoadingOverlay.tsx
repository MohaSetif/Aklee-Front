import React from "react";
import { View, Text, ActivityIndicator } from "react-native";

export default function LoadingOverlay({ processingStage }: { processingStage: string | null }) {
  return (
    <View className="absolute inset-0 bg-black/70 z-50 items-center justify-center">
      <View className="p-8 bg-background-dark rounded-2xl items-center shadow-xl">
        <ActivityIndicator size="large" color="#54C392" />
        <Text className="text-white text-lg mt-4 font-medium">{processingStage || "Processing..."}</Text>
      </View>
    </View>
  );
}
