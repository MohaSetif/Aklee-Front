
import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  NUTRIENT_MAPPING,
  NutrientKey,
  NutritionData,
} from "@/constants/nutrition";
import { useT } from "@/constants/useT";

interface Props {
  editableNutritionData: Partial<NutritionData>;
  updateNutrientValue: (
    key: NutrientKey,
    value: string
  ) => void;
  calculateScore: () => void;
}

const COLORS = {
  primary: "#55D99A",
  bright: "#79E9B0",
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  surface: "#101914",
  input: "#0B130E",
  border: "#1D2B22",
};

export default function EditForm({
  editableNutritionData,
  updateNutrientValue,
  calculateScore,
}: Props) {
  const t = useT();

  const nutrients = Object.keys(
    NUTRIENT_MAPPING
  ) as NutrientKey[];

  return (
    <View style={{ marginBottom: 32 }}>

      {/* Section heading */}
      <View style={{ marginBottom: 19, marginTop: 30 }}>
        <Text
          style={{
            color: COLORS.primary,
            fontSize: 10,
            fontWeight: "700",
            letterSpacing: 2.5,
            marginBottom: 9,
          }}
        >
          {t("editForm.eyebrow", { defaultValue: "NUTRITION DATA" })}
        </Text>

        <Text
          style={{
            color: COLORS.text,
            fontSize: 23,
            fontWeight: "700",
            letterSpacing: -0.7,
          }}
        >
          {t("editForm.title")}
        </Text>

        <Text
          style={{
            color: COLORS.secondary,
            fontSize: 13,
            lineHeight: 20,
            marginTop: 7,
          }}
        >
          {t("editForm.subtitle", {
            defaultValue: "Adjust the nutritional values to refine your analysis.",
          })}
        </Text>
      </View>

      {/* Form container */}
      <View
        style={{
          backgroundColor: COLORS.surface,
          borderRadius: 24,
          borderWidth: 1,
          borderColor: COLORS.border,
          padding: 18,
        }}
      >

        {/* Form header */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 9,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons
              name="options-outline"
              size={17}
              color={COLORS.primary}
            />

            <Text
              style={{
                color: COLORS.text,
                fontSize: 13,
                fontWeight: "700",
                marginLeft: 9,
              }}
            >
              {t("editForm.breakdown", { defaultValue: "Nutrient breakdown" })}
            </Text>
          </View>

          <Text
            style={{
              color: COLORS.muted,
              fontSize: 10,
              fontWeight: "700",
              letterSpacing: 1,
            }}
          >
            {nutrients.length} {t("editForm.values", { defaultValue: "VALUES" })}
          </Text>
        </View>

        {/* Nutrient inputs */}
        {nutrients.map((key, index) => (
          <View
            key={key}
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              paddingVertical: 15,
              borderBottomWidth:
                index !== nutrients.length - 1 ? 1 : 0,
              borderBottomColor: COLORS.border,
            }}
          >
            {/* Nutrient information */}
            <View
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                marginRight: 12,
              }}
            >
              <View
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 13,
                  backgroundColor: "#17271E",
                  borderWidth: 1,
                  borderColor: "#294735",
                  justifyContent: "center",
                  alignItems: "center",
                  marginRight: 12,
                }}
              >
                {NUTRIENT_MAPPING[key].icon}
              </View>

              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    color: COLORS.text,
                    fontSize: 13,
                    fontWeight: "600",
                  }}
                >
                  {t(
                    `nutrients.${NUTRIENT_MAPPING[key].display}`
                  )}
                </Text>

                <Text
                  style={{
                    color: COLORS.muted,
                    fontSize: 10,
                    marginTop: 3,
                  }}
                >
                  {t("editForm.per100g", { defaultValue: "Per 100g" })}
                </Text>
              </View>
            </View>

            {/* Editable value */}
            <View
              style={{
                width: 92,
                height: 43,
                backgroundColor: COLORS.input,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: "#29382E",
                flexDirection: "row",
                alignItems: "center",
                paddingHorizontal: 10,
              }}
            >
              <TextInput
                value={
                  editableNutritionData[key]?.toString() || ""
                }
                keyboardType="decimal-pad"
                onChangeText={(value) =>
                  updateNutrientValue(key, value)
                }
                placeholder="0"
                placeholderTextColor="#526158"
                selectTextOnFocus
                style={{
                  flex: 1,
                  color: COLORS.bright,
                  fontSize: 15,
                  fontWeight: "700",
                  textAlign: "right",
                  paddingVertical: 0,
                }}
              />
            </View>
          </View>
        ))}

        {/* Divider */}
        <View
          style={{
            height: 1,
            backgroundColor: COLORS.border,
            marginTop: 13,
            marginBottom: 19,
          }}
        />

        {/* Calculate button */}
        <TouchableOpacity
          activeOpacity={0.82}
          onPress={calculateScore}
          style={{
            height: 55,
            borderRadius: 16,
            backgroundColor: COLORS.primary,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            shadowColor: COLORS.primary,
            shadowOffset: { width: 0, height: 5 },
            shadowOpacity: 0.16,
            shadowRadius: 12,
            elevation: 4,
          }}
        >
          <Ionicons
            name="sparkles"
            size={19}
            color="#08130D"
          />

          <Text
            style={{
              color: "#08130D",
              fontSize: 14,
              fontWeight: "800",
              marginLeft: 10,
              letterSpacing: 0.1,
            }}
          >
            {t("editForm.calculateButton")}
          </Text>

          <Ionicons
            name="arrow-forward"
            size={17}
            color="#08130D"
            style={{ marginLeft: 10 }}
          />
        </TouchableOpacity>

        {/* Supporting note */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 13,
          }}
        >
          <Ionicons
            name="shield-checkmark-outline"
            size={13}
            color={COLORS.muted}
          />

          <Text
            style={{
              color: COLORS.muted,
              fontSize: 10,
              marginLeft: 6,
            }}
          >
            {t("editForm.reviewNote", {
              defaultValue: "Review your values before calculating",
            })}
          </Text>
        </View>
      </View>
    </View>
  );
}
