import React from "react";
import { View, Text } from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { useT } from "@/constants/useT";

export default function HowItWorks() {
  const t = useT();
  
  const steps = [
    {
      text: t("galleryHowItWorks.step1.text"),
      icon: <Ionicons name="image-outline" size={22} color="#fff" />,
    },
    {
      text: t("galleryHowItWorks.step2.text"),
      icon: <MaterialIcons name="edit" size={22} color="#fff" />,
    },
    {
      text: t("galleryHowItWorks.step3.text"),
      icon: <FontAwesome5 name="award" size={20} color="#fff" />,
    },
  ];

  return (
    <View className="mt-10 border border-white/25 rounded-2xl p-3 bg-background-light">
      <Text className="text-white font-bold text-2xl mb-6 mt-3 text-center">
        {t("galleryHowItWorks.title")}
      </Text>

      <View className="space-y-5">
        {steps.map((step, i) => (
          <View key={i} className="p-2 rounded-2xl flex-row items-center">
            <View className="bg-primary/90 w-12 h-12 rounded-xl items-center justify-center mr-4 shadow-lg">
              {step.icon}
            </View>
            <View className="flex-1">
              <Text className="text-white font-semibold text-base mb-1">
                {t("galleryHowItWorks.stepLabel", { number: i + 1 })}
              </Text>
              <Text className="text-gray-400 text-sm leading-5">
                {step.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
