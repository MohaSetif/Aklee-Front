import React from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { NUTRIENT_MAPPING, NutrientKey, NutritionData } from "@/constants/nutrition";
import { useT } from "@/constants/useT";

interface Props {
  editableNutritionData: Partial<NutritionData>;
  updateNutrientValue: (key: NutrientKey, value: string) => void;
  calculateScore: () => void;
}

export default function EditForm({ editableNutritionData, updateNutrientValue, calculateScore }: Props) {
  const t = useT();
  return (
    <View className="bg-background-light rounded-2xl p-6 mb-8">
      <Text className="text-white text-xl font-bold mb-6">{t('editForm.title')}</Text>
      {(Object.keys(NUTRIENT_MAPPING) as NutrientKey[]).map(key => (
        <View key={key} className="flex-row justify-between items-center py-4 border-b border-gray-700 last:border-b-0">
          <View className="flex-row items-center">
            <View className="mr-3 h-6 w-6 items-center justify-center">{NUTRIENT_MAPPING[key].icon}</View>
            <Text className="text-white/90 font-medium text-base">{t(`nutrients.${NUTRIENT_MAPPING[key].display}`)}</Text>
          </View>
          <TextInput
            className="bg-background-lighter text-white px-4 py-3 rounded-lg w-24 text-right font-medium text-base"
            value={editableNutritionData[key]?.toString() || ""}
            keyboardType="numeric"
            onChangeText={(value) => updateNutrientValue(key, value)}
            placeholder="0"
            placeholderTextColor="#71717a"
          />
        </View>
      ))}
      <TouchableOpacity className="mt-8 py-4 rounded-xl items-center shadow-lg bg-primary" onPress={calculateScore}>
        <Text className="text-white font-bold text-lg">{t('editForm.calculateButton')}</Text>
      </TouchableOpacity>
    </View>
  );
}
