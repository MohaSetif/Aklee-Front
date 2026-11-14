import { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Pressable } from 'react-native';
import { Camera, CameraView, useCameraPermissions } from 'expo-camera';
import { CameraType } from 'expo-camera/build/Camera.types';
import * as FileSystem from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library';
import { useRouter } from "expo-router";
import { useIsFocused } from "@react-navigation/native";
import { useTranslation } from "react-i18next";
import { useTopGap } from "@/hooks/useTopGap";

export default function Scan() {
  const { t } = useTranslation();
  const topGap = useTopGap();
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const router = useRouter();
  const isFocused = useIsFocused(); // Track if screen is focused
  const [cameraReady, setCameraReady] = useState(false);

  // Reset camera state when screen gets focus
  useEffect(() => {
    if (isFocused && permission?.granted) {
      setCameraReady(true);
    } else {
      setCameraReady(false);
    }
  }, [isFocused, permission]);

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-background-base px-4" style={{ paddingTop: topGap }}>
        <Text className="text-lg text-gray-400 mb-4 text-center">
          {t("scan.permissionMessage", {
            defaultValue: "We need your permission to show the camera",
          })}
        </Text>

        <Pressable
          onPress={requestPermission}
          className="bg-primary px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-semibold text-base">
            {t("scan.grantPermission", {
              defaultValue: "Grant Permission",
            })}
          </Text>
        </Pressable>
      </View>
    );
  }

  async function ensurePermissions() {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      alert(
        t("scan.mediaPermission", {
          defaultValue: "Permission to access media library is required!",
        })
      );
      return false;
    }
    return true;
  }

  async function takePicture() {
    if (!cameraRef.current || !cameraReady) return;
   
    const hasPermission = await ensurePermissions();
    if (!hasPermission) return;
   
    try {
      const photo = await cameraRef.current.takePictureAsync();
      const fileName = `${Date.now()}.jpg`;
      const filePath = `${FileSystem.documentDirectory}${fileName}`;
     
      await FileSystem.moveAsync({ from: photo.uri, to: filePath });
      console.log("✅ Saved Image Path:", filePath);
       
      // Save to MediaLibrary (only in dev builds)
      await MediaLibrary.saveToLibraryAsync(filePath);
   
      // Navigate to gallery
      router.push(`/gallery?newImage=${encodeURIComponent(filePath)}`);
    } catch (error) {
      console.error("❌ Error saving image:", error);
    }
  }

  // Handle camera ready state
  const onCameraReady = () => {
    setCameraReady(true);
  };

  return (
    <View style={styles.container}>
      {isFocused && (
        <CameraView 
          ref={cameraRef} 
          style={styles.camera} 
          facing={facing}
          onCameraReady={onCameraReady}
        >
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              className='m-4 bg-red-600 h-16 w-16 border-2 border-white rounded-full' 
              onPress={takePicture}
              disabled={!cameraReady}
            >
            </TouchableOpacity>
          </View>
        </CameraView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center' },
  message: { textAlign: 'center', paddingBottom: 10 },
  camera: { flex: 1 },
  buttonContainer: { flexDirection: 'row', position: 'absolute', bottom: 100, width: '100%', justifyContent: 'space-around' },
  text: { fontSize: 18, color: 'white' },
});