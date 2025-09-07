import React from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { cards } from "@/constants/Cards";
import { useTranslation } from "react-i18next";

export default function Features({ fadeAnim, translateYAnim }: any) {
  const { t } = useTranslation();

  return (
    <View className="px-6 py-8">
      <View className="space-y-4">
        {cards.map((card) => (
          <Animated.View
            key={card.id}
            style={[styles.featureCard, { opacity: fadeAnim, transform: [{ translateY: translateYAnim }] }]}
          >
            <View className="bg-background-light p-6 rounded-2xl border border-background-lighter shadow-lg">
              <View className="flex-row items-center mb-4">
                <View className="bg-primary/25 p-3 rounded-lg">
                  <MaterialCommunityIcons
                    name={card.icon as keyof typeof MaterialCommunityIcons.glyphMap}
                    size={24}
                    color="#10b981"
                  />
                </View>
                <View className="ml-3">
                  <Text className="text-white text-xl font-bold">{t(card.title)}</Text>
                </View>
              </View>
              <Text className="text-gray-300 text-base">{t(card.text)}</Text>
            </View>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  featureCard: {
    marginBottom: 12,
    shadowColor: "#10b981",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
});
