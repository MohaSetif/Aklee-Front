
import React from "react";
import { View, Text } from "react-native";
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { useT } from "@/constants/useT";

const COLORS = {
  primary: "#55D99A",
  bright: "#79E9B0",
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  surface: "#101914",
  border: "#1D2B22",
};

export default function HowItWorks() {
  const t = useT();

  const steps = [
    {
      text: t("galleryHowItWorks.step1.text"),
      icon: (
        <Ionicons
          name="image-outline"
          size={21}
          color={COLORS.primary}
        />
      ),
    },
    {
      text: t("galleryHowItWorks.step2.text"),
      icon: (
        <MaterialIcons
          name="edit"
          size={21}
          color={COLORS.primary}
        />
      ),
    },
    {
      text: t("galleryHowItWorks.step3.text"),
      icon: (
        <FontAwesome5
          name="award"
          size={19}
          color={COLORS.primary}
        />
      ),
    },
  ];

  return (
    <View className="mt-10 mb-12">

      {/* Section heading */}
      <View className="mb-6">
        <Text
          style={{
            color: COLORS.primary,
            fontSize: 10,
            fontWeight: "700",
            letterSpacing: 2.5,
            marginBottom: 9,
          }}
        >
          {t("galleryHowItWorks.eyebrow", { defaultValue: "THE PROCESS" })}
        </Text>

        <Text
          style={{
            color: COLORS.text,
            fontSize: 23,
            fontWeight: "700",
            letterSpacing: -0.7,
          }}
        >
          {t("galleryHowItWorks.title")}
        </Text>
      </View>

      {/* Steps container */}
      <View
        style={{
          backgroundColor: COLORS.surface,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: COLORS.border,
          padding: 18,
          overflow: "hidden",
        }}
      >
        {steps.map((step, i) => (
          <View
            key={i}
            style={{
              flexDirection: "row",
              alignItems: "center",
              minHeight: 88,
            }}
          >

            {/* Timeline */}
            <View
              style={{
                width: 52,
                alignItems: "center",
                alignSelf: "stretch",
              }}
            >
              <View
                style={{
                  width: 43,
                  height: 43,
                  borderRadius: 15,
                  backgroundColor: "#17271E",
                  borderWidth: 1,
                  borderColor: "#294735",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 1,
                }}
              >
                {step.icon}
              </View>

              {i !== steps.length - 1 && (
                <View
                  style={{
                    position: "absolute",
                    top: 48,
                    bottom: -2,
                    width: 1,
                    backgroundColor: "#294735",
                  }}
                />
              )}
            </View>

            {/* Step content */}
            <View
              style={{
                flex: 1,
                paddingVertical: 17,
                paddingLeft: 10,
                borderBottomWidth:
                  i !== steps.length - 1 ? 1 : 0,
                borderBottomColor: "#1D2B22",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 6,
                }}
              >
                <Text
                  style={{
                    color: COLORS.text,
                    fontSize: 15,
                    fontWeight: "700",
                    letterSpacing: -0.2,
                  }}
                >
                  {t("galleryHowItWorks.stepLabel", {
                    number: i + 1,
                  })}
                </Text>

                <Text
                  style={{
                    color: "#496352",
                    fontSize: 11,
                    fontWeight: "700",
                    letterSpacing: 1.5,
                  }}
                >
                  0{i + 1}
                </Text>
              </View>

              <Text
                style={{
                  color: COLORS.secondary,
                  fontSize: 13,
                  lineHeight: 20,
                }}
              >
                {step.text}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}
