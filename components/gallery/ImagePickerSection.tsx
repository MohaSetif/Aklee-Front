import { useT } from "@/constants/useT";
import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

interface Props {
  selectedImage: string | null;
  onPickImage: () => void;
  onRemoveImage: () => void;
}

export default function ImagePickerSection({ selectedImage, onPickImage, onRemoveImage }: Props) {
  const t = useT();

  return selectedImage ? (
    <View className="mb-8 rounded-2xl overflow-hidden border-2 border-white/25 relative">
      <Image source={{ uri: selectedImage }} style={{ width: "auto", height: 300 }} />
      <TouchableOpacity 
        className="absolute top-3 right-3 bg-red-500/90 rounded-full p-2 h-10 w-10 justify-center items-center"
        onPress={onRemoveImage}
      >
        <Text className="text-white font-bold">✕</Text>
      </TouchableOpacity>
    </View>
  ) : (
    <View className="items-center justify-center bg-background-dark h-72 rounded-2xl mb-8 border border-white/25">
      <Text className="text-gray-400 mb-4 text-lg">{t('imagePicker.noImage')}</Text>
      <TouchableOpacity
        className="bg-background-dark border-2 border-primary py-3 px-8 rounded-xl items-center"
        onPress={onPickImage}
      >
        <Text className="text-primary font-semibold text-lg">{t('imagePicker.selectButton')}</Text>
      </TouchableOpacity>
    </View>
  );
}
