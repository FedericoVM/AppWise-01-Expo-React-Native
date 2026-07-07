import { ButtonType, COLORS } from "@/constants/calculadorLayout";
import { Dimensions, Pressable, StyleSheet, Text } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const GAP = 12;
const PADDING = 16;
const BTN_SIZE = (SCREEN_WIDTH - PADDING * 2 - GAP * 3) / 4; // Tamaño del botón basado en el ancho de la pantalla

interface CustomButtonProps {
  label: string;
  type: ButtonType;
  active?: boolean;
  onPress: () => void;
}

const BG_COLOR: Record<ButtonType, string> = {
  dark: COLORS.btnDark,
  light: COLORS.btnLight,
  orange: COLORS.btnOrange,
};

export default function CustomButton({
  label,
  type,
  active = false,
  onPress,
}: CustomButtonProps) {
  console.log(SCREEN_WIDTH);
  const bgColor = active ? COLORS.btnOrangeActive : BG_COLOR[type];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: bgColor,
          width: BTN_SIZE,
          opacity: pressed ? 0.7 : 1, // cambia la opacidad al presionar
        },
      ]}
    >
      <Text
        style={[styles.label, { color: "white" }]}
        adjustsFontSizeToFit
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: BTN_SIZE,
    borderRadius: BTN_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 32,
    fontWeight: "400",
  },
});
