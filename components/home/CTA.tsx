
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();

  return (
    <View className="px-6 mb-12 pb-20 bg-[#080F0C]">
      <View
        className="rounded-[32px] overflow-hidden border border-emerald-400/20"
        style={{
          shadowColor: "#22C982",
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.16,
          shadowRadius: 24,
          elevation: 8,
        }}
      >
        <LinearGradient
          colors={["#173D29", "#10291C", "#0D1D14"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ padding: 28, alignItems: "center" }}
        >
          {/* Ambient decorative elements */}
          <View
            className="absolute rounded-full"
            style={{
              width: 190,
              height: 190,
              top: -110,
              right: -55,
              backgroundColor: "rgba(65,220,140,0.09)",
            }}
          />

          <View
            className="absolute rounded-full"
            style={{
              width: 140,
              height: 140,
              bottom: -100,
              left: -45,
              backgroundColor: "rgba(65,220,140,0.07)",
            }}
          />

          {/* Icon */}
          <View className="w-[76px] h-[76px] rounded-[26px] items-center justify-center mb-6 border border-emerald-300/30 bg-emerald-400/10">
            <LinearGradient
              colors={["#2BD987", "#159957"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 58,
                height: 58,
                borderRadius: 20,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons
                name="scan-outline"
                size={30}
                color="#FFFFFF"
              />
            </LinearGradient>
          </View>

          {/* Heading */}
          <Text className="text-white text-[25px] font-extrabold text-center leading-8 mb-3">
            {t("readiness")}
          </Text>

          <Text className="text-[#B2C7B9] text-sm text-center leading-6 mb-8 px-2">
            {t("subtitle")}
          </Text>

          {/* CTA button */}
          <TouchableOpacity
            onPress={() => router.push("/scan")}
            activeOpacity={0.85}
            className="w-full rounded-full overflow-hidden"
            style={{
              shadowColor: "#22C982",
              shadowOffset: { width: 0, height: 5 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 5,
            }}
          >
            <LinearGradient
              colors={["#35E69A", "#19B96F", "#11965A"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 17,
                paddingHorizontal: 24,
              }}
            >
              <Ionicons
                name="scan"
                size={21}
                color="#062014"
              />

              <Text className="ml-3 text-[#062014] font-extrabold text-[15px]">
                {t("getStarted")}
              </Text>

              <View className="absolute right-5">
                <Ionicons
                  name="arrow-forward"
                  size={19}
                  color="#062014"
                />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Bottom detail */}
          <View className="flex-row items-center mt-6">
            <Ionicons
              name="sparkles"
              size={13}
              color="#79DDA9"
            />
            <Text className="text-[#91B9A0] text-[10px] font-semibold tracking-wider ml-2">
              {t("cta.footer", { defaultValue: "AI-POWERED FOOD INTELLIGENCE" })}
            </Text>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}
