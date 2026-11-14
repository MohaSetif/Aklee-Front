import React, { useContext, useRef, useEffect } from "react";
import { ScrollView, Animated } from "react-native";
import authContext from "@/contexts/authContext";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import CTA from "@/components/home/CTA";

export default function HomeScreen() {
  const auth = useContext(authContext);
  if (!auth) return null;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(translateYAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView className="flex-1 mt-4 bg-background-base" showsVerticalScrollIndicator={false}>
      <Hero user={auth.user} />
      <Features fadeAnim={fadeAnim} translateYAnim={translateYAnim} />
      <HowItWorks />
      <CTA />
    </ScrollView>
  );
}
