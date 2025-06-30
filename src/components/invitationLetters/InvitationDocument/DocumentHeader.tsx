import { Image, StyleSheet, Text, View } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    borderBottom: "2px solid #6B7280",
    paddingBottom: 8,
    marginBottom: 12,
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 70,
  },
  textContainer: {
    marginLeft: 12,
    fontSize: 10,
    color: "#1F2937",
    gap: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    textTransform: "uppercase",
  },
});

export function HeaderPDF() {
  return (
    <View style={styles.header}>
      <Image style={styles.logo} src="/Logosigloxx.jpeg" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>UNIVERSIDAD NACIONAL SIGLO XX</Text>
        <Text>ESCUELA DE POSTGRADO</Text>
        <Text>COCHABAMBA</Text>
      </View>
    </View>
  );
}
