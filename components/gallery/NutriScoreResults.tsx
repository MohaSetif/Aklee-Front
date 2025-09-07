import React from "react";
import { Text, TouchableOpacity, Animated } from "react-native";
import GradeBadge from "./GradeBadge";
import NutrientBars from "./NutrientBars";
import { NutritionData } from "@/constants/nutrition";

interface Props {
  nutrients: Partial<NutritionData>,
  fadeAnim: Animated.Value;
  scaleAnim: Animated.Value;
  trueScore: string | null;
  resetStates: () => void;
}

export default function NutriScoreResults({ nutrients, fadeAnim, scaleAnim, trueScore, resetStates }: Props) {
  return (
    <Animated.View className="items-center mt-2 mb-8" style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
      <Text className="text-white text-2xl font-bold mb-6">Nutri-Score Result</Text>
      <GradeBadge grade={trueScore} />
      <Text className="text-gray-400 mt-8 px-6 text-center text-base leading-6">
        The Nutri-Score rates food products on a scale from A (healthiest) to E (least healthy) based on nutritional content.
      </Text>
      <TouchableOpacity className="mt-10 bg-primary py-4 px-8 rounded-xl items-center shadow-lg" onPress={resetStates}>
        <Text className="text-white font-bold text-lg">Scan Another Product</Text>
      </TouchableOpacity>
      <NutrientBars nutrients={nutrients} />
    </Animated.View>
  );
}
