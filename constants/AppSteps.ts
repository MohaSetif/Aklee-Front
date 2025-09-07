import { ImageSourcePropType } from "react-native";

export type AppFeature = {
  id: number;
  image: ImageSourcePropType;
  titleKey: string;
  descKey: string;
};

export const appFeatures: AppFeature[] = [
  {
    id: 1,
    titleKey: "appFeatures.1.title",
    descKey: "appFeatures.1.description",
    image: require("@/assets/images/camera.png"),
  },
  {
    id: 2,
    titleKey: "appFeatures.2.title",
    descKey: "appFeatures.2.description",
    image: require("@/assets/images/crop.png"),
  },
  {
    id: 3,
    titleKey: "appFeatures.3.title",
    descKey: "appFeatures.3.description",
    image: require("@/assets/images/gallery.png"),
  },
  {
    id: 4,
    titleKey: "appFeatures.4.title",
    descKey: "appFeatures.4.description",
    image: require("@/assets/images/nutrients_fields.png"),
  },
  {
    id: 5,
    titleKey: "appFeatures.5.title",
    descKey: "appFeatures.5.description",
    image: require("@/assets/images/after_scan.png"),
  },
  {
    id: 6,
    titleKey: "appFeatures.6.title",
    descKey: "appFeatures.6.description",
    image: require("@/assets/images/nutrients_bars.png"),
  },
];
