
import React from "react";
import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  NUTRIENT_MAPPING,
  NutrientKey,
  NutritionData,
} from "@/constants/nutrition";
import { useT } from "@/constants/useT";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  nutrients?: Partial<NutritionData>;
}

const COLORS = {
  primary: "#55D99A",
  bright: "#79E9B0",
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  surface: "#101914",
  track: "#1B2920",
  border: "#1D2B22",
};

const NutrientBar = ({
  nutrientKey,
  value,
}: {
  nutrientKey: NutrientKey;
  value: number;
}) => {
  const { icon, display, maxValue, unit } =
    NUTRIENT_MAPPING[nutrientKey];

  const t = useT();

  const safeValue = Number.isFinite(value)
    ? Math.max(0, value)
    : 0;

  const percentage = Math.max(
    0,
    Math.min(
      (safeValue / maxValue) * 100,
      100
    )
  );

  const formattedValue = Number.isInteger(safeValue)
    ? safeValue.toString()
    : safeValue.toFixed(1);

  return (
    <View style={{ marginBottom: 23 }}>

      {/* Nutrient heading */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 11,
        }}
      >

        {/* Icon and name */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            flex: 1,
          }}
        >
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 12,
              backgroundColor: "#17271E",
              borderWidth: 1,
              borderColor: "#294735",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 11,
            }}
          >
            {icon}
          </View>

          <Text
            style={{
              color: COLORS.text,
              fontSize: 13,
              fontWeight: "600",
            }}
          >
            {t(`nutrients.${display}`)}
          </Text>
        </View>

        {/* Nutrient value */}
        <View
          style={{
            alignItems: "flex-end",
            marginLeft: 8,
          }}
        >
          <Text
            style={{
              color: COLORS.text,
              fontSize: 14,
              fontWeight: "700",
              letterSpacing: -0.3,
            }}
          >
            {formattedValue}
            <Text
              style={{
                color: COLORS.secondary,
                fontSize: 11,
                fontWeight: "500",
              }}
            >
              {" "}{unit}
            </Text>
          </Text>
        </View>
      </View>

      {/* Progress bar */}
      <View
        style={{
          height: 7,
          width: "100%",
          backgroundColor: COLORS.track,
          borderRadius: 10,
          overflow: "hidden",
          borderWidth: 0.5,
          borderColor: "#29382E",
        }}
      >
        {percentage > 0 && (
          <LinearGradient
            colors={[
              "#36B77A",
              COLORS.primary,
              COLORS.bright,
            ]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              width: `${percentage}%`,
              height: "100%",
              borderRadius: 10,
            }}
          />
        )}
      </View>

      {/* Scale indicator */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 6,
        }}
      >
        <Text
          style={{
            color: COLORS.muted,
            fontSize: 9,
          }}
        >
          0
        </Text>

        <Text
          style={{
            color: COLORS.muted,
            fontSize: 10,
            fontWeight: "600",
          }}
        >
          {Math.round(percentage)}% of scale
        </Text>
      </View>
    </View>
  );
};

export default function NutrientBars({ nutrients }: Props) {
  const t = useT();

  const nutrientKeys = Object.keys(
    NUTRIENT_MAPPING
  ) as NutrientKey[];

  return (
    <View
      style={{
        width: "100%",
        marginTop: 30,
        marginBottom: 24,
        backgroundColor: COLORS.surface,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: 20,
      }}
    >

      {/* Section heading */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 25,
        }}
      >
        <View>
          <Text
            style={{
              color: COLORS.primary,
              fontSize: 10,
              fontWeight: "700",
              letterSpacing: 2.2,
              marginBottom: 8,
            }}
          >
            {t("nutrientBars.eyebrow", { defaultValue: "ANALYSIS" })}
          </Text>

          <Text
            style={{
              color: COLORS.text,
              fontSize: 21,
              fontWeight: "700",
              letterSpacing: -0.6,
            }}
          >
            {t("nutrientBars.nutritionBreakdown")}
          </Text>
        </View>

        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 14,
            backgroundColor: "#17271E",
            borderWidth: 1,
            borderColor: "#294735",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons
            name="stats-chart-outline"
            size={19}
            color={COLORS.primary}
          />
        </View>
      </View>

      {/* Nutrient list */}
      {nutrientKeys.map((key) => (
        <NutrientBar
          key={key}
          nutrientKey={key}
          value={Number(nutrients?.[key] ?? 0)}
        />
      ))}

      {/* Footer */}
      <View
        style={{
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          paddingTop: 14,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Ionicons
          name="information-circle-outline"
          size={15}
          color={COLORS.muted}
        />

        <Text
          style={{
            color: COLORS.muted,
            fontSize: 10,
            marginLeft: 7,
            flex: 1,
          }}
        >
          {t("nutrientBars.note", {
            defaultValue:
              "Bars represent values relative to their configured maximum scale, not recommended daily intake.",
          })}
        </Text>
      </View>
    </View>
  );
}
