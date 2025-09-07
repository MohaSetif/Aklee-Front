import React, { use, useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { getGradeColor, GRADE_DETAILS } from "@/constants/nutrition";
import { useT } from "@/constants/useT";

export default function GradeBadge({ grade }: { grade: string | null }) {
  if (!grade) return null;

  const upperGrade = grade.toUpperCase();
  const colorInfo = getGradeColor(upperGrade);
  const description = GRADE_DETAILS[upperGrade] || "";
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const t = useT();

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true })
      ])
    ).start();
  }, []);

  return (
    <View className="items-center justify-center w-full">
      <Animated.View
        style={{ transform: [{ scale: pulseAnim }], shadowColor: colorInfo.primary, shadowOpacity: 0.5, shadowRadius: 10 }}
      >
        <LinearGradient colors={colorInfo.gradient} className="w-32 h-32 rounded-full items-center justify-center shadow-2xl">
          <Text className="text-white text-7xl font-bold">{upperGrade}</Text>
        </LinearGradient>
      </Animated.View>
      <Text className="text-white text-xl font-medium mt-6 text-center">{t(`grades.${upperGrade}`)}</Text>
    </View>
  );
}
