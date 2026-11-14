
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  I18nManager,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, Ionicons } from "@expo/vector-icons";
import {
  loginUser,
  registerUser,
  LoginForm,
  RegisterForm,
} from "@/utils/actions";
import LogoWhite from "@/assets/images/svg/LogoWhite";
import { useToast } from "@/contexts/toastContext";
import { useTranslation } from "react-i18next";
import { useTopGap } from "@/hooks/useTopGap";

// FIELD COMPONENT — kept outside AuthScreen to preserve TextInput focus
type FieldProps = {
  icon: React.ComponentProps<typeof Feather>["name"];
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  password?: boolean;
  visible?: boolean;
  toggleVisibility?: () => void;
  keyboardType?: "default" | "email-address";
  autoCapitalize?: "none" | "words";
  returnKeyType?: "next" | "done";
  isRTL: boolean;
};

function Field({
  icon,
  placeholder,
  value,
  onChangeText,
  password = false,
  visible = false,
  toggleVisibility,
  keyboardType = "default",
  autoCapitalize = "none",
  returnKeyType = "next",
  isRTL,
}: FieldProps) {
  return (
    <View
      className="flex-row items-center rounded-2xl mb-3 px-4"
      style={{
        height: 58,
        backgroundColor: "#101B15",
        borderWidth: 1,
        borderColor: "#26382E",
      }}
    >
      <Feather name={icon} size={19} color="#6D9A7E" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#65776B"
        secureTextEntry={password && !visible}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        returnKeyType={returnKeyType}
        autoCorrect={false}
        selectionColor="#55D99A"
        style={{
          flex: 1,
          color: "#FFFFFF",
          fontSize: 14,
          marginHorizontal: 13,
          textAlign: isRTL ? "right" : "left",
        }}
      />

      {password && (
        <TouchableOpacity onPress={toggleVisibility} activeOpacity={0.7}>
          <Feather
            name={visible ? "eye-off" : "eye"}
            size={19}
            color="#6D9A7E"
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

export default function AuthScreen() {
  const router = useRouter();
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const topGap = useTopGap();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");

  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loginForm, setLoginForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const isRTL = i18n.language === "ara" || I18nManager.isRTL;
  const screenWidth = Dimensions.get("window").width;

  const slideAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: mode === "login" ? 0 : 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0.3,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [mode, slideAnim, fadeAnim]);

  const loginTranslate = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -screenWidth],
  });

  const registerTranslate = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [screenWidth, 0],
  });

  const handleLogin = async () => {
    if (loading) return;

    if (!loginForm.email.trim() || !loginForm.password) {
      setError(
        t("auth.validation", {
          defaultValue: "Please fill in all fields.",
        })
      );
      return;
    }

    setError("");
    setLoading("login");

    try {
      const res = await loginUser(loginForm);

      if (res.success) {
        showToast({ text: res.message, status: 200 });
        router.replace("/");
      } else {
        showToast({ text: res.message, status: 400 });
        setError(res.message);
      }
    } catch {
      setError(t("error.title"));
    } finally {
      setLoading("");
    }
  };

  const handleRegister = async () => {
    if (loading) return;

    if (
      !registerForm.name.trim() ||
      !registerForm.email.trim() ||
      !registerForm.password ||
      !registerForm.confirmPassword
    ) {
      setError(
        t("auth.validation", {
          defaultValue: "Please fill in all fields.",
        })
      );
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError(
        t("auth.passwordMismatch", {
          defaultValue: "Passwords do not match.",
        })
      );
      return;
    }

    setError("");
    setLoading("register");

    try {
      const res = await registerUser(registerForm);

      if (res.success) {
        showToast({ text: res.message, status: 200 });
        router.replace("/");
      } else {
        showToast({ text: res.message, status: 400 });
        setError(res.message);
      }
    } catch {
      setError(t("error.title"));
    } finally {
      setLoading("");
    }
  };

  const switchMode = (nextMode: "login" | "register") => {
    if (loading || nextMode === mode) return;
    setError("");
    setMode(nextMode);
  };

  const PrimaryButton = ({
    onPress,
    label,
    busy,
  }: {
    onPress: () => void;
    label: string;
    busy: boolean;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!!loading}
      activeOpacity={0.85}
      className="mt-3"
    >
      <LinearGradient
        colors={["#70E9AC", "#35D58A", "#19B974"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{
          height: 58,
          borderRadius: 18,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "row",
          opacity: loading ? 0.7 : 1,
          elevation: 5,
        }}
      >
        {busy ? (
          <ActivityIndicator color="#06110B" />
        ) : (
          <>
            <Text className="text-[#06110B] text-base font-bold">
              {label}
            </Text>
            <Feather
              name="arrow-up-right"
              size={19}
              color="#06110B"
              style={{ marginLeft: 9 }}
            />
          </>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#080F0C]"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* FIXED BACK BUTTON */}
      <View
        style={{
          position: "absolute",
          top: topGap,
          left: 25,
          zIndex: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => router.replace("/")}
          activeOpacity={0.7}
          className="flex-row items-center"
          style={{
            paddingVertical: 9,
            paddingHorizontal: 13,
            borderRadius: 16,
            backgroundColor: "rgba(255,255,255,0.045)",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <Feather
            name={isRTL ? "arrow-right" : "arrow-left"}
            size={17}
            color="#70E9AC"
          />
          <Text className="text-[#A8B9AE] text-xs font-medium ml-2">
            {t("common.back", { defaultValue: "Back" })}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 25,
          paddingTop: topGap + 20,
          paddingBottom: 45,
        }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        showsVerticalScrollIndicator={false}
      >
        {/* AMBIENT BACKGROUND */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: -100,
            left: -115,
            width: 290,
            height: 290,
            borderRadius: 150,
            overflow: "hidden",
          }}
        >
          <LinearGradient
            colors={[
              "rgba(34,201,130,0.20)",
              "rgba(34,201,130,0.07)",
              "transparent",
            ]}
            style={{ flex: 1 }}
          />
        </View>

        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            bottom: 60,
            right: -170,
            width: 300,
            height: 300,
            borderRadius: 150,
            backgroundColor: "rgba(34,201,130,0.045)",
          }}
        />

        {/* BRAND */}
        <View className="items-center mb-9">
          <View className="items-center justify-center">
            <LogoWhite w={125} h={125} />
          </View>

          <Text className="text-white text-[29px] font-bold mt-3 tracking-tight">
            {mode === "login"
              ? t("auth.welcome", { defaultValue: "Welcome back." })
              : t("auth.join", { defaultValue: "Join Aklee." })}
          </Text>

          <Text className="text-[#82968A] text-sm mt-2 text-center leading-6">
            {mode === "login"
              ? t("auth.loginSubtitle", {
                  defaultValue: "Good food starts with a little inspiration.",
                })
              : t("auth.registerSubtitle", {
                  defaultValue: "Your journey to smarter food choices starts here.",
                })}
          </Text>
        </View>

        {/* AUTH CARD */}
        <View
          className="rounded-[30px] p-5 overflow-hidden"
          style={{
            backgroundColor: "#0D1711",
            borderWidth: 1,
            borderColor: "#20382A",
          }}
        >
          {/* TOP ACCENT */}
          <LinearGradient
            colors={["transparent", "#35D58A", "transparent"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              position: "absolute",
              top: 0,
              left: 25,
              right: 25,
              height: 1,
            }}
          />

          {/* MODE SWITCH */}
          <View
            className="flex-row p-1 rounded-[20px] mb-6"
            style={{
              backgroundColor: "#080F0C",
              borderWidth: 1,
              borderColor: "#1B3023",
            }}
          >
            <Pressable
              onPress={() => switchMode("login")}
              className="flex-1"
              style={{ borderRadius: 16 }}
            >
              <View
                className="py-3 items-center"
                style={{
                  borderRadius: 16,
                  backgroundColor:
                    mode === "login" ? "#193B29" : "transparent",
                  borderWidth: mode === "login" ? 1 : 0,
                  borderColor: "rgba(112,233,172,0.22)",
                }}
              >
                <Text
                  className="font-bold text-sm"
                  style={{
                    color: mode === "login" ? "#70E9AC" : "#718177",
                  }}
                >
                  {t("auth.login")}
                </Text>
              </View>
            </Pressable>

            <Pressable
              onPress={() => switchMode("register")}
              className="flex-1"
              style={{ borderRadius: 16 }}
            >
              <View
                className="py-3 items-center"
                style={{
                  borderRadius: 16,
                  backgroundColor:
                    mode === "register" ? "#193B29" : "transparent",
                  borderWidth: mode === "register" ? 1 : 0,
                  borderColor: "rgba(112,233,172,0.22)",
                }}
              >
                <Text
                  className="font-bold text-sm"
                  style={{
                    color: mode === "register" ? "#70E9AC" : "#718177",
                  }}
                >
                  {t("auth.register")}
                </Text>
              </View>
            </Pressable>
          </View>

          {/* FORM HEADING */}
          <Animated.View style={{ opacity: fadeAnim }}>
            <Text className="text-white text-xl font-bold mb-1">
              {mode === "login" ? t("auth.login") : t("auth.register")}
            </Text>

            <Text className="text-[#718177] text-xs mb-5">
              {mode === "login"
                ? t("auth.loginDetails", {
                    defaultValue: "Enter your details to continue.",
                  })
                : t("auth.registerDetails", {
                    defaultValue: "Create your Aklee account.",
                  })}
            </Text>
          </Animated.View>

          {/* ERROR */}
          {!!error && (
            <View
              className="flex-row items-center p-3 rounded-xl mb-4"
              style={{
                backgroundColor: "#351B1B",
                borderWidth: 1,
                borderColor: "#693333",
              }}
            >
              <Ionicons
                name="alert-circle-outline"
                size={18}
                color="#F87171"
              />
              <Text className="text-[#FCA5A5] text-xs flex-1 ml-2">
                {error}
              </Text>
            </View>
          )}

          {/* FORMS */}
          <View
            style={{
              height: mode === "login" ? 210 : 350,
              overflow: "hidden",
            }}
          >
            {/* LOGIN */}
            <Animated.View
              style={{
                position: "absolute",
                width: "100%",
                transform: [{ translateX: loginTranslate }],
              }}
              pointerEvents={mode === "login" ? "auto" : "none"}
            >
              <Field
                icon="mail"
                placeholder={t("auth.email")}
                value={loginForm.email}
                onChangeText={(text) =>
                  setLoginForm((prev) => ({ ...prev, email: text }))
                }
                keyboardType="email-address"
                isRTL={isRTL}
              />

              <Field
                icon="lock"
                placeholder={t("auth.password")}
                value={loginForm.password}
                onChangeText={(text) =>
                  setLoginForm((prev) => ({ ...prev, password: text }))
                }
                password
                visible={showLoginPassword}
                toggleVisibility={() =>
                  setShowLoginPassword((prev) => !prev)
                }
                returnKeyType="done"
                isRTL={isRTL}
              />

              <PrimaryButton
                onPress={handleLogin}
                label={t("auth.login")}
                busy={loading === "login"}
              />
            </Animated.View>

            {/* REGISTER */}
            <Animated.View
              style={{
                position: "absolute",
                width: "100%",
                transform: [{ translateX: registerTranslate }],
              }}
              pointerEvents={mode === "register" ? "auto" : "none"}
            >
              <Field
                icon="user"
                placeholder={t("auth.name")}
                value={registerForm.name}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({ ...prev, name: text }))
                }
                autoCapitalize="words"
                isRTL={isRTL}
              />

              <Field
                icon="mail"
                placeholder={t("auth.email")}
                value={registerForm.email}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({ ...prev, email: text }))
                }
                keyboardType="email-address"
                isRTL={isRTL}
              />

              <Field
                icon="lock"
                placeholder={t("auth.password")}
                value={registerForm.password}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({ ...prev, password: text }))
                }
                password
                visible={showRegisterPassword}
                toggleVisibility={() =>
                  setShowRegisterPassword((prev) => !prev)
                }
                isRTL={isRTL}
              />

              <Field
                icon="shield"
                placeholder={t("auth.confirmPassword")}
                value={registerForm.confirmPassword}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({
                    ...prev,
                    confirmPassword: text,
                  }))
                }
                password
                visible={showConfirmPassword}
                toggleVisibility={() =>
                  setShowConfirmPassword((prev) => !prev)
                }
                returnKeyType="done"
                isRTL={isRTL}
              />

              <PrimaryButton
                onPress={handleRegister}
                label={t("auth.register")}
                busy={loading === "register"}
              />
            </Animated.View>
          </View>

          {/* FOOTER */}
          <View
            className="flex-row items-center justify-center mt-5 pt-4"
            style={{
              borderTopWidth: 1,
              borderTopColor: "#20382A",
            }}
          >
            <Ionicons
              name="shield-checkmark-outline"
              size={15}
              color="#55D99A"
            />
            <Text className="text-[#718177] text-xs ml-2">
              {t("auth.secure", {
                defaultValue: "Your information stays private and secure.",
              })}
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
