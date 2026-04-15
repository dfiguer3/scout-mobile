import { useWindowDimensions } from "react-native";

export const FIGMA_W = 393;
export const FIGMA_H = 852;

/** Scale Figma (393×852) coordinates to the current device. */
export function useDesignScale() {
  const { width, height } = useWindowDimensions();
  const sx = width / FIGMA_W;
  const sy = height / FIGMA_H;
  return { sx, sy, width, height };
}
