import React from "react";
import { View, Text, StyleSheet } from "@react-pdf/renderer";
import { InvitationLetterI } from "@/types/invitationLetter";

const styles = StyleSheet.create({
  rightAlign: {
    textAlign: "right",
    marginBottom: 12,
  },
  bold: {
    fontWeight: "bold",
  },
  section: {
    marginBottom: 12,
  },
  upper: {
    textTransform: "uppercase",
  },
  underline: {
    textDecoration: "underline",
  },
  grayText: {
    color: "#374151",
  },
  mt14: {
    marginTop: 56,
  },
  mt2: {
    marginTop: 8,
  },
  endAlign: {
    textAlign: "right",
  },
  paragraphBlock: {
    marginBottom: 24,
    fontSize: 10,
  },
  paragraph: {
    marginBottom: 8,
    textAlign: "justify",
  },
});

const LetterHeaderSectionPDF = ({
  currentDate,
  letter,
}: {
  currentDate: string;
  letter: InvitationLetterI;
}) => (
  <>
    <View style={styles.rightAlign}>
      <Text>Cochabamba, {currentDate}</Text>
      <Text>
        <Text style={styles.bold}>ID:</Text> {letter.id}
      </Text>
    </View>

    <View style={styles.section}>
      <Text>
        <Text style={styles.bold}>A:</Text> {letter.to}
      </Text>
      <Text>
        <Text style={styles.bold}>De:</Text> {letter.from}
      </Text>
      <Text style={styles.bold}>COORDINADOR(A) DEL PROGRAMA</Text>
      <Text
        style={[
          styles.bold,
          styles.underline,
          styles.upper,
          styles.grayText,
          styles.mt14,
        ]}
      >
        {letter.program}
      </Text>
      <Text
        style={[styles.bold, styles.underline, styles.mt2, styles.endAlign]}
      >
        REF: INVITACIÓN PARA IMPARTIR DOCENCIA {letter.module}
      </Text>
    </View>

    <View style={styles.paragraphBlock}>
      <Text>Estimado Docente:</Text>
      <Text style={styles.paragraph}>
        Como preámbulo, reciba usted el más cordial saludo y deseos de éxito en
        las labores que desempeña como profesional sobresaliente; conocedores de
        su amplia experiencia profesional y conocimientos académicos, nos
        permitimos hacerle la presente invitación para que pueda formar parte de
        nuestro selecto plantel docente, y pueda compartir sus conocimientos y
        experiencias.
      </Text>
      <Text style={styles.paragraph}>
        La Escuela de Negocios ESAM está avalada bajo convenio con la
        Universidad Nacional Siglo XX, seguros de contar con su valiosa
        participación, comparto el cronograma y el contenido mínimo del módulo,
        así como todo lo relacionado a la estructura de calificación y
        honorarios profesionales:
      </Text>
    </View>
  </>
);

export default LetterHeaderSectionPDF;
