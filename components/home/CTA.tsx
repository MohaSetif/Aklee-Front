import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();
  return (
    <View className="px-6 py-12 mb-20 bg-background-base">
      <View className="bg-background-light rounded-2xl p-8 items-center border border-background-lighter shadow-xl">
        <View className="bg-primary/25 p-4 rounded-full mb-4">
          <Ionicons name="scan-outline" size={32} color="#10b981" />
        </View>
        <Text className="text-white text-xl font-bold mb-2 text-center">{t("readiness")}</Text>
        <Text className="text-gray-400 text-center mb-6">{t("subtitle")}</Text>
        <TouchableOpacity
          onPress={() => router.push("/scan")}
          className="bg-primary rounded-full px-8 py-3 flex-row items-center justify-center shadow"
          activeOpacity={0.9}
        >
          <Ionicons name="scan" size={20} color="white" />
          <Text className="ml-2 text-white font-bold">{t("getStarted")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
