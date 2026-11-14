
import { useT } from "@/constants/useT";
import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  selectedImage: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
}

const COLORS = {
  primary: "#55D99A",
  bright: "#79E9B0",
  text: "#F2F7F3",
  secondary: "#91A197",
  muted: "#5E7064",
  surface: "#101914",
  border: "#1D2B22",
};

export default function ImagePickerSection({
  selectedImage,
  onPickImage,
  onRemoveImage,
}: Props) {
  const t = useT();

  return (
    <View style={{ marginBottom: 8 }}>

      {/* Section label */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 13,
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
          {t("imagePicker.noImage")}
        </Text>

        <View
          style={{
            backgroundColor: "#17271E",
            paddingHorizontal: 10,
            paddingVertical: 5,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: COLORS.primary,
              fontSize: 9,
              fontWeight: "700",
              letterSpacing: 1.2,
            }}
          >
            {selectedImage
              ? t("imagePicker.imageReady", { defaultValue: "IMAGE READY" })
              : "NUTRISCAN"}
          </Text>
        </View>
      </View>

      {/* Selected image */}
      {selectedImage ? (
        <View
          style={{
            height: 290,
            borderRadius: 24,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "#294735",
            backgroundColor: COLORS.surface,
          }}
        >
          <Image
            source={{ uri: selectedImage }}
            style={{
              width: "100%",
              height: "100%",
            }}
            resizeMode="cover"
          />

          {/* Image overlay */}
          <View
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 55,
              backgroundColor: "rgba(8,15,12,0.55)",
            }}
          />

          {/* Bottom image information */}
          <View
            style={{
              position: "absolute",
              bottom: 17,
              left: 18,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Ionicons
              name="checkmark-circle"
              size={17}
              color={COLORS.bright}
            />

            <Text
              style={{
                color: COLORS.text,
                fontSize: 12,
                fontWeight: "600",
                marginLeft: 7,
              }}
            >
              {t("imagePicker.imageSelected", {
                defaultValue: "Image successfully selected",
              })}
            </Text>
          </View>

          {/* Remove button */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={onRemoveImage}
            style={{
              position: "absolute",
              top: 14,
              right: 14,
              width: 42,
              height: 42,
              borderRadius: 15,
              backgroundColor: "rgba(8,15,12,0.85)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.15)",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Ionicons
              name="trash-outline"
              size={18}
              color="#F2F7F3"
            />
          </TouchableOpacity>
        </View>
      ) : (

        /* Empty upload state */
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onPickImage}
          style={{
            height: 300,
            borderRadius: 24,
            backgroundColor: COLORS.surface,
            borderWidth: 1,
            borderColor: "#294735",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Ambient glow */}
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              width: 190,
              height: 190,
              borderRadius: 95,
              backgroundColor: "#163A27",
              opacity: 0.35,
              top: -90,
              left: -65,
            }}
          />

          {/* Upload icon */}
          <View
            style={{
              width: 68,
              height: 68,
              borderRadius: 22,
              backgroundColor: "#172B20",
              borderWidth: 1,
              borderColor: "#31583E",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 21,
            }}
          >
            <Ionicons
              name="cloud-upload-outline"
              size={29}
              color={COLORS.bright}
            />
          </View>

          <Text
            style={{
              color: COLORS.text,
              fontSize: 17,
              fontWeight: "700",
              letterSpacing: -0.3,
              marginBottom: 8,
            }}
          >
            {t("imagePicker.noImage")}
          </Text>

          <Text
            style={{
              color: COLORS.secondary,
              fontSize: 12,
              textAlign: "center",
              lineHeight: 19,
              marginHorizontal: 30,
              marginBottom: 23,
            }}
          >
            {t("imagePicker.instructions", {
              defaultValue: "Select a food photo to discover its nutritional information",
            })}
          </Text>

          {/* Select button */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: COLORS.primary,
              paddingHorizontal: 21,
              paddingVertical: 12,
              borderRadius: 13,
            }}
          >
            <Ionicons
              name="image-outline"
              size={17}
              color="#08130D"
            />

            <Text
              style={{
                color: "#08130D",
                fontSize: 13,
                fontWeight: "800",
                marginLeft: 9,
              }}
            >
              {t("imagePicker.selectButton")}
            </Text>

            <Ionicons
              name="arrow-forward"
              size={15}
              color="#08130D"
              style={{ marginLeft: 9 }}
            />
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}
