import React from "react";
import { View, Text } from "react-native";
import { useT } from "@/constants/useT";

export default function GalleryHeader() {
  const t = useT();

  return (
    <View className="mb-9 mt-12">
      <Text
        className="text-[10px] font-bold mb-[9px]"
        style={{
          color: "#55D99A",
          letterSpacing: 2.5,
        }}
      >
        AKLEE / GALLERY
      </Text>

      <Text
        className="text-[34px] font-bold"
        style={{
          color: "#F2F7F3",
          letterSpacing: -1,
        }}
      >
        NutriScan
      </Text>

      <Text
        className="text-[14px] mt-2"
        style={{
          color: "#89988E",
          lineHeight: 20,
        }}
      >
        {t("galleryHeader.subtitle")}
      </Text>
    </View>
  );
}