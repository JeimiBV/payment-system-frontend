import { Page, StyleSheet, View } from "@react-pdf/renderer";
import { HeaderPDF } from "./DocumentHeader";
import { FooterPDF } from "./DocumentFooter";
import { ReactNode } from "react";

const styles = StyleSheet.create({
  page: {
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#111827",
    paddingHorizontal: 32,
    paddingTop: 100,
    paddingBottom: 60,
  },
  header: {
    position: "absolute",
    top: 20,
    left: 32,
    right: 32,
    marginBottom: 40,
  },
  footer: {
    position: "absolute",
    bottom: 10,
    left: 32,
    right: 32,
  },
  content: {
      fontSize: 11,
      color: "#1f2937",
      padding: 32,
      fontFamily: "Helvetica",
      lineHeight: 1.6,
      backgroundColor: "#ffffff",
      maxWidth: 816,
      marginLeft: "auto",
      marginRight: "auto",
      marginTop: 90,
    },
});

export const PageWithHeader = ({ children }: { children: ReactNode }) => (
  <Page size="LETTER" style={styles.page}>
    <View fixed style={styles.header}>
      <HeaderPDF />
    </View>

    <View fixed style={styles.footer}>
      <FooterPDF />
    </View>

    <View style={styles.content}>
      {children}
    </View>
  </Page>
);