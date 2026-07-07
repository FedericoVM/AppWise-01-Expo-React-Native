import { StatusBar, StyleSheet, View } from "react-native";
import CustomButton from "@/components/CustomButton";
import { BUTTONS_ROWS, COLORS } from "@/constants/calculadorLayout";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={COLORS.backgroundColor}
      />
      <View style={styles.screen}>
        {/* Display */}
        <View></View>
        {/* Grilla de Botones */}
        <View style={styles.grid}>
          {BUTTONS_ROWS.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((button) => (
                <CustomButton
                  key={button.label + button.type}
                  label={button.label}
                  type={button.type}
                  onPress={() => {}}
                />
              ))}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.backgroundColor,
  },
  screen: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 10,
  },
  grid: {
    gap: 12,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
});
