
import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { AppFeature } from "@/constants/AppSteps";
import { useTranslation } from "react-i18next";

export default function ZigZag({
  step,
  index,
}: {
  step: AppFeature;
  index: number;
}) {
  const { t } = useTranslation();
  const isEven = index % 2 === 0;

  return (
    <View
      className="w-full px-6"
      style={{
        flexDirection: isEven ? "row" : "row-reverse",
        alignItems: "center",
        gap: 16,
      }}
    >
      {/* Image card */}
      <View
        className="rounded-[24px] overflow-hidden border border-emerald-400/20"
        style={{
          width: 128,
          height: 218,
          backgroundColor: "#14231A",
          shadowColor: "#22C982",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 18,
          elevation: 5,
        }}
      >
        {step.image ? (
          <>
            <Image
              source={step.image}
              style={{
                width: "100%",
                height: "100%",
              }}
              contentFit="cover"
              transition={300}
              onError={() =>
                console.error(
                  `Failed to load image for step: ${step.titleKey}`
                )
              }
            />

            {/* Image overlay */}
            <LinearGradient
              colors={[
                "rgba(8,15,12,0.15)",
                "transparent",
                "rgba(8,15,12,0.75)",
              ]}
              locations={[0, 0.45, 1]}
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              }}
            />
          </>
        ) : (
          <View
            className="flex-1 items-center justify-center"
            style={{ backgroundColor: "#14231A" }}
          >
            <Ionicons
              name="image-outline"
              size={30}
              color="#557565"
            />
            <Text className="text-[#718C7C] text-[10px] mt-2">
              {t("common.noImage", { defaultValue: "No Image" })}
            </Text>
          </View>
        )}

        {/* Floating step number */}
        <View
          className="absolute top-3 left-3 w-9 h-9 rounded-full items-center justify-center border border-emerald-300/30"
          style={{ backgroundColor: "rgba(8,25,16,0.85)" }}
        >
          <Text className="text-emerald-300 text-sm font-extrabold">
            {String(index + 1).padStart(2, "0")}
          </Text>
        </View>

        {/* Bottom accent */}
        <View className="absolute bottom-0 left-0 right-0 h-[3px] bg-emerald-400/80" />
      </View>

      {/* Text content */}
      <View
        className="flex-1 rounded-[22px] py-5 px-4 border border-white/[0.06]"
        style={{
          backgroundColor: "rgba(17,30,23,0.72)",
          minHeight: 170,
          justifyContent: "center",
        }}
      >
        {/* Step indicator */}
        <View className="flex-row items-center mb-3">
          <View className="w-6 h-[2px] bg-emerald-400 rounded-full mr-2" />
          <Text className="text-emerald-400 text-[10px] font-bold tracking-[2px]">
            {t("common.step", { defaultValue: "STEP" }).toUpperCase()} {String(index + 1).padStart(2, "0")}
          </Text>
        </View>

        <Text className="text-white text-lg font-extrabold leading-6 mb-3">
          {t(step.titleKey)}
        </Text>

        <Text className="text-[#91A49A] text-[12px] leading-[20px]">
          {t(step.descKey)}
        </Text>

        {/* Small decorative detail */}
        <View className="flex-row items-center mt-4">
          <View className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <View className="w-5 h-[1px] bg-emerald-400/30 ml-1.5" />
        </View>
      </View>
    </View>
  );
}
