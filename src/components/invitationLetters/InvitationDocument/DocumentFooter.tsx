import { View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  footerContainer: {
    marginTop: 12,
    fontSize: 10,
    textAlign: "center",
    color: "#1F2937",
  },
  gradientBackground: {
    backgroundColor: "#ffffff",
    paddingVertical: 4,
  },
  redLine: {
    height: 3,
    backgroundColor: "#8B0000",
    marginTop: 2,
  },
});

export function FooterPDF() {
  return (
    <View style={styles.footerContainer} fixed>
      <View style={styles.gradientBackground}>
        <Text>AVENIDA RAMÓN RIVERO - PLAZUELA QUINTANILLA</Text>
        <Text>
          EDIFICIO LOS TIEMPOS | TORRE 1 - PISO 10 | CEL: +591 62671307
        </Text>
      </View>
      <View style={styles.redLine} />
    </View>
  );
}
