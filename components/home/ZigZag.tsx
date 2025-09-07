import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { AppFeature } from "@/constants/AppSteps";
import { useTranslation } from "react-i18next";

export default function ZigZag({ step, index }: { step: AppFeature; index: number }) {
  const { t } = useTranslation();
  const isEven = index % 2 === 0;

  return (
    <View
      className="w-full px-6 mb-12"
      style={{
        flexDirection: isEven ? "row" : "row-reverse",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
      }}
    >
      {/* Image */}
      <View className="w-32 h-64 rounded-2xl overflow-hidden bg-background-light border border-background-lighter shadow-lg">
        {step.image ? (
          <>
            <Image
              source={step.image}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              onError={() => console.error(`Failed to load image for step: ${step.titleKey}`)}
            />
            <LinearGradient
              colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.6)"]}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                height: "40%",
              }}
            />
          </>
        ) : (
          <View
            style={{
              width: "100%",
              height: "100%",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#1e293b",
            }}
          >
            <Ionicons name="image" size={24} color="#64748b" />
            <Text style={{ color: "#64748b", fontSize: 10 }}>No Image</Text>
          </View>
        )}
      </View>

      {/* Text */}
      <View style={{ flex: 1 }}>
        <View className="flex-row items-center mb-2">
          <View className="bg-primary/25 aspect-square w-8 rounded-full items-center justify-center mr-3">
            <Text className="text-primary font-bold text-sm">{index + 1}</Text>
          </View>
          <Text className="text-white w-56 text-xl font-bold">{t(step.titleKey)}</Text>
        </View>
        <Text className="text-gray-400 text-sm leading-relaxed">{t(step.descKey)}</Text>
      </View>
    </View>
  );
}
