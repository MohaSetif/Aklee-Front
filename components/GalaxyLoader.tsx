
import React, { useEffect, useRef } from "react";
import { View, Animated, Easing, StyleSheet } from "react-native";

interface GalaxyLoaderProps {
  color?: string;
  size?: number;
}

const STAR_COUNT = 3;
const DOTS_PER_ARM = 30;

// Create logarithmic spiral arms
const spiralDots = Array.from({ length: STAR_COUNT }, (_, arm) =>
  Array.from({ length: DOTS_PER_ARM }, (_, i) => {
    const t = i / DOTS_PER_ARM;
    const angle = t * Math.PI * 2.1 + (arm * Math.PI * 2) / STAR_COUNT;
    const radius = 5 + t * 39;

    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.43,
      scale: 0.65 + Math.random() * 0.85,
      opacity: 0.25 + (1 - t) * 0.65,
    };
  })
);

const backgroundStars = Array.from({ length: 24 }, (_, i) => ({
  x: ((i * 37 + 13) % 100) / 100,
  y: ((i * 61 + 29) % 100) / 100,
  size: i % 4 === 0 ? 2 : 1.2,
  opacity: 0.25 + (i % 5) * 0.12,
}));

export default function GalaxyLoader({
  color = "#54C392",
  size = 100,
}: GalaxyLoaderProps) {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const spin = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 24000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    const breathing = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    const glowing = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    spin.start();
    breathing.start();
    glowing.start();

    return () => {
      spin.stop();
      breathing.stop();
      glowing.stop();
    };
  }, [rotation, pulse, shimmer]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const coreScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.88, 1.13],
  });

  const coreOpacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 1],
  });

  const center = size / 2;
  const galaxySize = size * 0.9;
  const factor = galaxySize / 100;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      {/* Background stars */}
      {backgroundStars.map((star, i) => (
        <View
          key={`star-${i}`}
          style={{
            position: "absolute",
            width: star.size * factor,
            height: star.size * factor,
            borderRadius: 99,
            left: star.x * size,
            top: star.y * size,
            backgroundColor: "#D8FFF0",
            opacity: star.opacity,
          }}
        />
      ))}

      {/* Galaxy rotation */}
      <Animated.View
        style={{
          position: "absolute",
          width: galaxySize,
          height: galaxySize,
          alignItems: "center",
          justifyContent: "center",
          transform: [{ rotate: spin }],
        }}
      >
        {/* Diffuse galaxy disk */}
        <View
          style={{
            position: "absolute",
            width: galaxySize * 0.94,
            height: galaxySize * 0.43,
            borderRadius: 999,
            backgroundColor: color,
            opacity: 0.09,
            transform: [{ rotate: "-18deg" }],
          }}
        />

        {/* Outer nebula haze */}
        <View
          style={{
            position: "absolute",
            width: galaxySize * 0.78,
            height: galaxySize * 0.34,
            borderRadius: 999,
            backgroundColor: color,
            opacity: 0.13,
            transform: [{ rotate: "-18deg" }],
          }}
        />

        {/* Spiral arms */}
        {spiralDots.map((arm, armIndex) => (
          <React.Fragment key={`arm-${armIndex}`}>
            {arm.map((dot, i) => {
              const dotSize = (i < 5 ? 3.2 : 2.1) * factor * dot.scale;

              return (
                <View
                  key={`dot-${armIndex}-${i}`}
                  style={{
                    position: "absolute",
                    width: dotSize,
                    height: dotSize,
                    borderRadius: 99,
                    left: center - dotSize / 2 + dot.x * factor,
                    top: center - dotSize / 2 + dot.y * factor,
                    backgroundColor: i % 5 === 0 ? "#D7FFF0" : color,
                    opacity: dot.opacity,
                    shadowColor: color,
                    shadowOpacity: 0.9,
                    shadowRadius: 4,
                    elevation: 3,
                  }}
                />
              );
            })}
          </React.Fragment>
        ))}
      </Animated.View>

      {/* Bright galactic nucleus */}
      <Animated.View
        style={{
          position: "absolute",
          width: size * 0.27,
          height: size * 0.27,
          borderRadius: 999,
          backgroundColor: color,
          opacity: 0.13,
          transform: [{ scale: coreScale }],
        }}
      />

      {/* Inner nucleus */}
      <Animated.View
        style={{
          width: size * 0.105,
          height: size * 0.105,
          borderRadius: 999,
          backgroundColor: "#D9FFF0",
          opacity: coreOpacity,
          shadowColor: color,
          shadowOpacity: 1,
          shadowRadius: size * 0.16,
          shadowOffset: { width: 0, height: 0 },
          elevation: 12,
        }}
      />
    </View>
  );
}
