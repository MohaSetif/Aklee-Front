
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Animated,
  Easing,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  getGradeColor,
  GRADE_DETAILS,
} from "@/constants/nutrition";
import { Ionicons } from "@expo/vector-icons";
import { useT } from "@/constants/useT";

const COLORS = {
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  surface: "#101914",
  border: "#1D2B22",
};

export default function GradeBadge({
  grade,
}: {
  grade: string | null;
}) {
  const t = useT();

  const pulseAnim = useRef(
    new Animated.Value(1)
  ).current;

  const glowAnim = useRef(
    new Animated.Value(0.35)
  ).current;

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.035,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    const glow = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 0.65,
          duration: 1800,
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0.35,
          duration: 1800,
          useNativeDriver: false,
        }),
      ])
    );

    pulse.start();
    glow.start();

    return () => {
      pulse.stop();
      glow.stop();
    };
  }, [pulseAnim, glowAnim]);

  if (!grade) return null;

  const upperGrade = grade.toUpperCase();
  const colorInfo = getGradeColor(upperGrade);
  const description = GRADE_DETAILS[upperGrade] || "";

  return (
    <View
      style={{
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 20,
      }}
    >

      {/* Small eyebrow */}
      <Text
        style={{
          color: COLORS.secondary,
          fontSize: 10,
          fontWeight: "700",
          letterSpacing: 2.8,
          marginBottom: 25,
        }}
      >
        {t("gradeBadge.eyebrow", { defaultValue: "NUTRITIONAL RATING" })}
      </Text>

      {/* Grade emblem */}
      <Animated.View
        style={{
          transform: [{ scale: pulseAnim }],
          alignItems: "center",
          justifyContent: "center",
        }}
      >

        {/* Outer glow */}
        <Animated.View
          style={{
            position: "absolute",
            width: 184,
            height: 184,
            borderRadius: 92,
            backgroundColor: colorInfo.primary,
            opacity: glowAnim,
            shadowColor: colorInfo.primary,
            shadowOpacity: 0.8,
            shadowRadius: 35,
            elevation: 10,
          }}
        />

        {/* Outer ring */}
        <View
          style={{
            width: 172,
            height: 172,
            borderRadius: 86,
            borderWidth: 1,
            borderColor: colorInfo.primary + "55",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#0B130E",
          }}
        >

          {/* Inner ring */}
          <View
            style={{
              width: 148,
              height: 148,
              borderRadius: 74,
              borderWidth: 1,
              borderColor: colorInfo.primary + "80",
              alignItems: "center",
              justifyContent: "center",
              padding: 7,
            }}
          >
            {/* Main gradient badge */}
            <LinearGradient
              colors={colorInfo.gradient}
              start={{ x: 0.15, y: 0 }}
              end={{ x: 0.85, y: 1 }}
              style={{
                width: 130,
                height: 130,
                borderRadius: 65,
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.2)",
              }}
            >
              <Text
                style={{
                  color: "#FFFFFF",
                  fontSize: 76,
                  fontWeight: "900",
                  letterSpacing: -5,
                  lineHeight: 86,
                  textShadowColor: "rgba(0,0,0,0.15)",
                  textShadowOffset: { width: 0, height: 3 },
                  textShadowRadius: 5,
                }}
              >
                {upperGrade}
              </Text>
            </LinearGradient>
          </View>
        </View>
      </Animated.View>

      {/* Grade title */}
      <View
        style={{
          alignItems: "center",
          marginTop: 29,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: colorInfo.primary + "18",
            borderColor: colorInfo.primary + "40",
            borderWidth: 1,
            borderRadius: 20,
            paddingHorizontal: 13,
            paddingVertical: 6,
            marginBottom: 12,
          }}
        >
          <Ionicons
            name="sparkles"
            size={13}
            color={colorInfo.primary}
          />

          <Text
            style={{
              color: colorInfo.primary,
              fontSize: 10,
              fontWeight: "800",
              letterSpacing: 1.5,
              marginLeft: 7,
            }}
          >
            {t(`grades.${upperGrade}`)}
          </Text>
        </View>
      </View>

    </View>
  );
}
