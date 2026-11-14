
import React, { useCallback, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
  Platform,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useTranslation } from "react-i18next";

interface ToastProps {
  text: string;
  status: number;
  onDismiss?: () => void;
  position?: "top" | "bottom";
  visible?: boolean;
  duration?: number;
}

const Toast = ({
  text,
  status,
  onDismiss,
  position = "bottom",
  visible = true,
  duration = 3000,
}: ToastProps) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(
    new Animated.Value(position === "top" ? -25 : 25)
  ).current;
  const scale = useRef(new Animated.Value(0.96)).current;
  const progress = useRef(new Animated.Value(100)).current;

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isVisible = useRef(false);
  const onDismissRef = useRef(onDismiss);

  useEffect(() => {
    onDismissRef.current = onDismiss;
  }, [onDismiss]);

  const isSuccess = status >= 200 && status < 300;
  const isWarning = status >= 300 && status < 400;

  const toastColor = isSuccess
    ? "#55D99A"
    : isWarning
      ? "#F5B942"
      : "#F87171";

  const toastBackground = isSuccess
    ? "rgba(34, 201, 130, 0.10)"
    : isWarning
      ? "rgba(245, 185, 66, 0.10)"
      : "rgba(248, 113, 113, 0.10)";

  const iconName = isSuccess
    ? "check-circle-outline"
    : isWarning
      ? "alert-circle-outline"
      : "close-circle-outline";

  const { t } = useTranslation();

  const title = isSuccess
    ? t("toast.success", { defaultValue: "Success" })
    : isWarning
      ? t("toast.warning", { defaultValue: "Warning" })
      : t("toast.error", { defaultValue: "Something went wrong" });

  const handleDismiss = useCallback(() => {
    if (!isVisible.current) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    isVisible.current = false;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
      Animated.timing(translateY, {
        toValue: position === "top" ? -25 : 25,
        duration: 220,
        useNativeDriver: true,
        easing: Easing.in(Easing.ease),
      }),
      Animated.timing(scale, {
        toValue: 0.96,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        onDismissRef.current?.();
      }
    });
  }, [opacity, translateY, scale, position]);

  useEffect(() => {
    if (!visible) {
      if (isVisible.current) {
        handleDismiss();
      }
      return;
    }

    isVisible.current = true;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    opacity.setValue(0);
    translateY.setValue(position === "top" ? -25 : 25);
    scale.setValue(0.96);
    progress.setValue(100);

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
        easing: Easing.out(Easing.ease),
      }),
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 16,
        stiffness: 130,
        mass: 0.8,
      }),
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        damping: 16,
        stiffness: 130,
      }),
    ]).start();

    if (duration > 0) {
      Animated.timing(progress, {
        toValue: 0,
        duration,
        useNativeDriver: false,
        easing: Easing.linear,
      }).start();

      timerRef.current = setTimeout(() => {
        handleDismiss();
      }, duration);
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [
    visible,
    duration,
    position,
    handleDismiss,
    opacity,
    translateY,
    scale,
    progress,
  ]);

  if (!visible && !isVisible.current) return null;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.overlayContainer,
        position === "top" ? styles.topPosition : styles.bottomPosition,
      ]}
    >
      <Animated.View
      style={[
        styles.container,
        {
          opacity,
          borderWidth: 1,
          borderColor: `${toastColor}55`, // subtle 33% opacity
          transform: [{ translateY }, { scale }],
        },
      ]}
    >
        {/* SOFT FADED TOP ACCENT */}
        <LinearGradient
          colors={[
            "transparent",
            toastColor,
            toastColor,
            "transparent",
          ]}
          locations={[0, 0.3, 0.7, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.topAccent}
        />

        {/* CONTENT */}
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            {/* ICON */}
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: toastBackground },
              ]}
            >
              <MaterialCommunityIcons
                name={iconName}
                size={23}
                color={toastColor}
              />
            </View>

            {/* TITLE AND MESSAGE */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>{title}</Text>

              <Text style={styles.message}>
                {text}
              </Text>
            </View>

            {/* CLOSE BUTTON */}
            <TouchableOpacity
              onPress={handleDismiss}
              activeOpacity={0.7}
              style={styles.closeButton}
            >
              <MaterialCommunityIcons
                name="close"
                size={19}
                color="#82968A"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROGRESS BAR */}
        {duration > 0 && (
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  backgroundColor: toastColor,
                  width: progress.interpolate({
                    inputRange: [0, 100],
                    outputRange: ["0%", "100%"],
                  }),
                },
              ]}
            />
          </View>
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 9999,
    elevation: 9999,
    alignItems: "center",
    paddingHorizontal: 16,
    pointerEvents: "box-none",
  },

  topPosition: {
    top: Platform.OS === "ios" ? 58 : 25,
  },

  bottomPosition: {
    bottom: Platform.OS === "ios" ? 45 : 30,
  },

  container: {
    width: "100%",
    maxWidth: 500,
    borderRadius: 20,
    backgroundColor: "#0D1711",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 10,
  },

  topAccent: {
    height: 2,
    width: "100%",
    opacity: 0.9,
  },

  contentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 15,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconContainer: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  textContainer: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4,
  },

  message: {
    color: "#A8B9AE",
    fontSize: 12,
    lineHeight: 18,
  },

  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 6,
  },

  progressTrack: {
    height: 3,
    width: "100%",
    backgroundColor: "#1B2A20",
  },

  progressFill: {
    height: 3,
    borderRadius: 3,
  },
});

export default Toast;
