import React from "react";
import { View, Text } from "react-native";
import { NUTRIENT_MAPPING, NutrientKey, NutritionData } from "@/constants/nutrition";
import { useT } from "@/constants/useT";

interface Props {
  nutrients?: Partial<NutritionData>;
}

const NutrientBar = ({ nutrientKey, value }: { nutrientKey: NutrientKey; value: number }) => {
  const { icon, display, maxValue, unit } = NUTRIENT_MAPPING[nutrientKey];
  const percentage = Math.min((Number(value) / maxValue) * 100, 100);

  const getColor = (value: number) => {
    const hue = ((1 - value) * 120).toString(10);
    return `hsl(${hue},50%,50%)`;
  };

  const t = useT();

  return (
    <View className="mb-4">
      <View className="flex-row items-center justify-between mb-1">
        <View className="flex-row items-center">
          <View className="mr-3 h-6 w-6 items-center justify-center">
            {icon}
          </View>
          <Text className="text-gray-300 font-medium">
            {t(`nutrients.${display}`)}
          </Text>
        </View>
        <Text className="text-white font-medium">
          {value} {unit}
        </Text>
      </View>

      <View className="h-2 bg-background-lighter rounded-full overflow-hidden">
        <View
          className="h-full rounded-full"
          style={{
            width: `${percentage}%`,
            backgroundColor: getColor(percentage / 100),
          }}
        />
      </View>
    </View>
  );
};

export default function NutrientBars({ nutrients }: Props) {
  const t = useT();
  return (
    <View className="w-full mt-8 bg-background-light rounded-xl p-5">
      <Text className="text-white text-xl font-bold mb-4">{t("nutrientBars.nutritionBreakdown")}</Text>
      {(Object.keys(NUTRIENT_MAPPING) as NutrientKey[]).map(key => (
        <NutrientBar key={key} nutrientKey={key} value={Number((nutrients?.[key] ?? 0))} />
      ))}
    </View>
  );
}
