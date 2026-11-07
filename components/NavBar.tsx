
import React from "react";
import { View } from "react-native";
import {
  useLinkBuilder,
  BottomTabBarProps,
} from "@react-navigation/native";
import { PlatformPressable } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

type IconMapping = {
  [key: string]: keyof typeof Feather.glyphMap;
};

const iconMap: IconMapping = {
  index: "home",
  gallery: "image",
  profile: "user",
  scan: "camera",
};

const NavBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { buildHref } = useLinkBuilder();

  return (
    <View
      style={{
        position: "absolute",
        bottom: 22,
        left: 0,
        right: 0,
        alignItems: "center",
        zIndex: 10,
      }}
      pointerEvents="box-none"
    >
      {/* Outer ambient shadow */}
      <View
        style={{
          borderRadius: 100,
          shadowColor: "#22C982",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.15,
          shadowRadius: 22,
          elevation: 12,
        }}
      >
        {/* Glass container */}
        <LinearGradient
          colors={[
            "rgba(35,65,47,0.98)",
            "rgba(15,30,21,0.98)",
            "rgba(10,21,15,0.99)",
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{
            flexDirection: "row",
            borderRadius: 100,
            padding: 6,
            borderWidth: 1,
            borderColor: "rgba(142,242,191,0.20)",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              borderRadius: 100,
              padding: 3,
              backgroundColor: "rgba(5,14,9,0.45)",
            }}
          >
            {state.routes.map((route, index) => {
              const isFocused = state.index === index;
              const normalizedRouteName = route.name.replace("/", "");
              const iconName = iconMap[normalizedRouteName] || "circle";

              if (["login"].includes(route.name)) return null;

              const onPress = () => {
                const event = navigation.emit({
                  type: "tabPress",
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              };

              const onLongPress = () => {
                navigation.emit({
                  type: "tabLongPress",
                  target: route.key,
                });
              };

              return (
                <PlatformPressable
                  key={route.key}
                  href={buildHref(route.name, route.params)}
                  onPress={onPress}
                  onLongPress={onLongPress}
                  android_ripple={{
                    color: "transparent",
                    borderless: true,
                  }}
                  style={{
                    width: 54,
                    height: 54,
                    borderRadius: 100,
                    alignItems: "center",
                    justifyContent: "center",
                    marginHorizontal: 2,
                    overflow: "hidden",
                  }}
                >
                  {isFocused ? (
                    <LinearGradient
                      colors={["#35E69A", "#19B96F", "#128B53"]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        borderRadius: 100,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Feather
                        name={iconName}
                        size={21}
                        color="#062014"
                      />
                    </LinearGradient>
                  ) : (
                    <Feather
                      name={iconName}
                      size={20}
                      color="#8FA397"
                    />
                  )}
                </PlatformPressable>
              );
            })}
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

export default NavBar;
