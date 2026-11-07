import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  Animated,
  Dimensions,
  I18nManager,
} from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import {
  loginUser,
  registerUser,
  LoginForm,
  RegisterForm,
} from "@/utils/actions";
import { useColorScheme } from "nativewind";
import LogoWhite from "@/assets/images/svg/LogoWhite";
import { useToast } from "@/contexts/toastContext";
import { useTranslation } from "react-i18next";

export default function AuthScreen() {
  const router = useRouter();
  const { colorScheme } = useColorScheme();
  const screenWidth = Dimensions.get("window").width;
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();

  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState("");
  const [error, setError] = useState<string>("");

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

  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: mode === "login" ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [mode]);

  const loginTranslate = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -screenWidth],
  });

  const registerTranslate = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [screenWidth, 0],
  });

  async function handleLogin() {
    setError("");
    setLoading(t("auth.loading.login"));
    const res = await loginUser(loginForm);
    setLoading("");
    if (res.success) {
      showToast({ text: res.message, status: 200 });
      router.replace("/");
    } else {
      showToast({ text: res.message, status: 400 });
      setError(res.message);
    }
  }

  async function handleRegister() {
    setError("");
    setLoading(t("auth.loading.register"));
    const res = await registerUser(registerForm);
    setLoading("");
    if (res.success) {
      showToast({ text: res.message, status: 200 });
      router.replace("/");
    } else {
      showToast({ text: res.message, status: 400 });
      setError(res.message);
    }
  }

  return (
    <View className="flex-1 justify-center items-center px-4 bg-background-base">
      <View className="mb-12">
        <LogoWhite w={150} h={150} />
      </View>
      <View className="w-full max-w-md bg-background-lighter p-4 rounded-2xl shadow-xl overflow-hidden relative">
        {/* Toggle */}
        <View className="flex-row justify-between mb-6 bg-background-light rounded-full p-1">
          <Pressable
            className={`flex-1 p-2 rounded-full ${
              mode === "login" ? "bg-background-dark" : ""
            }`}
            onPress={() => setMode("login")}
          >
            <Text
              className={`text-center font-bold ${
                mode === "login" ? "text-primary" : "text-white/50"
              }`}
            >
              {t("auth.login")}
            </Text>
          </Pressable>
          <Pressable
            className={`flex-1 p-2 rounded-full ${
              mode === "register" ? "bg-background-dark" : ""
            }`}
            onPress={() => setMode("register")}
          >
            <Text
              className={`text-center font-bold ${
                mode === "register" ? "text-primary" : "text-white/50"
              }`}
            >
              {t("auth.register")}
            </Text>
          </Pressable>
        </View>

        {/* Error/Loading */}
        {error && (
          <Text className="text-error text-sm mb-2 text-center">{error}</Text>
        )}
        {loading && (
          <Text className="text-primary text-sm mb-2 text-center">
            {loading}
          </Text>
        )}

        {/* Forms */}
        <View className="h-[285px] relative overflow-hidden">
          {/* Login */}
          <Animated.View
            className="absolute w-full"
            style={{ transform: [{ translateX: loginTranslate }] }}
          >
            <TextInput
              placeholder={t("auth.email")}
              value={loginForm.email}
              onChangeText={(text) =>
                setLoginForm((prev) => ({ ...prev, email: text }))
              }
              placeholderTextColor="gray"
              style={{ textAlign: isRTL ? "right" : "left" }}
              className="w-full p-3 my-2 border rounded-md border-white/50 text-white"
            />
            <View className="w-full my-2 relative">
              <TextInput
                placeholder={t("auth.password")}
                secureTextEntry={!showLoginPassword}
                value={loginForm.password}
                onChangeText={(text) =>
                  setLoginForm((prev) => ({ ...prev, password: text }))
                }
                placeholderTextColor="gray"
                style={{ textAlign: isRTL ? "right" : "left" }}
                className="w-full p-3 border rounded-md border-white/50 text-white"
              />
              <TouchableOpacity
                className={`absolute top-3 ${isRTL ? "left-3" : "right-3"}`}
                onPress={() => setShowLoginPassword((prev) => !prev)}
              >
                <Feather
                  name={showLoginPassword ? "eye-off" : "eye"}
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              className="bg-primary px-5 py-3 rounded-lg mt-4"
              onPress={handleLogin}
            >
              <Text className="text-white text-lg text-center">
                {t("auth.login")}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Register */}
          <Animated.View
            className="absolute w-full"
            style={{ transform: [{ translateX: registerTranslate }] }}
          >
            <TextInput
              placeholder={t("auth.name")}
              value={registerForm.name}
              onChangeText={(text) =>
                setRegisterForm((prev) => ({ ...prev, name: text }))
              }
              placeholderTextColor="gray"
              style={{ textAlign: isRTL ? "right" : "left" }}
              className="w-full p-3 my-2 border rounded-md border-white/50 text-white"
            />
            <TextInput
              placeholder={t("auth.email")}
              value={registerForm.email}
              onChangeText={(text) =>
                setRegisterForm((prev) => ({ ...prev, email: text }))
              }
              placeholderTextColor="gray"
              style={{ textAlign: isRTL ? "right" : "left" }}
              className="w-full p-3 my-2 border rounded-md border-white/50 text-white"
            />
            <View className="w-full my-2 relative">
              <TextInput
                placeholder={t("auth.password")}
                secureTextEntry={!showRegisterPassword}
                value={registerForm.password}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({ ...prev, password: text }))
                }
                placeholderTextColor="gray"
                style={{ textAlign: isRTL ? "right" : "left" }}
                className="w-full p-3 border rounded-md border-white/50 text-white"
              />
              <TouchableOpacity
                className={`absolute top-3 ${isRTL ? "left-3" : "right-3"}`}
                onPress={() => setShowRegisterPassword((prev) => !prev)}
              >
                <Feather
                  name={showRegisterPassword ? "eye-off" : "eye"}
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            <View className="w-full my-2 relative">
              <TextInput
                placeholder={t("auth.confirmPassword")}
                secureTextEntry={!showConfirmPassword}
                value={registerForm.confirmPassword}
                onChangeText={(text) =>
                  setRegisterForm((prev) => ({
                    ...prev,
                    confirmPassword: text,
                  }))
                }
                placeholderTextColor="gray"
                style={{ textAlign: isRTL ? "right" : "left" }}
                className="w-full p-3 border rounded-md border-white/50 text-white"
              />
              <TouchableOpacity
                className={`absolute top-3 ${isRTL ? "left-3" : "right-3"}`}
                onPress={() => setShowConfirmPassword((prev) => !prev)}
              >
                <Feather
                  name={showConfirmPassword ? "eye-off" : "eye"}
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              className="bg-primary px-5 py-3 rounded-lg mt-4"
              onPress={handleRegister}
            >
              <Text className="text-white text-lg text-center">
                {t("auth.register")}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </View>
  );
}
