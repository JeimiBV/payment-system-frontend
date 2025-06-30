import {
  InvitationLetterI,
} from "@/types/invitationLetter";
import { View, Text, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  section: { marginBottom: 24, fontSize: 10 },
  heading: {
    fontWeight: "bold",
    textDecoration: "underline",
    marginBottom: 8,
    fontSize: 10,
  },
  row: { flexDirection: "row", width: "100%" },
  contentCell: {
    border: "1 solid black",
    padding: 4,
    fontSize: 9,
    textAlign: "justify",
    flex: 2,
  },
  rightSide: {
    flex: 3,
    borderTop: "1 solid black",
    borderRight: "1 solid black",
    borderBottom: "1 solid black",
    flexDirection: "column",
  },
  innerTableCell: {
    borderLeft: "1 solid black",
    borderBottom: "1 solid black",
    padding: 4,
    fontSize: 8,
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
    display: "flex",
    flex: 1,
  },
  innerRow: { display: "flex", flexDirection: "row" },
  headerText: {
    fontWeight: "bold",
    backgroundColor: "#001F5F",
    color: "white",
    padding: 4,
    fontSize: 9,
    textAlign: "center",
    borderRight: "1 solid black",
    borderLeft: "1 solid black",
    borderBottom: "1 solid black",
    flex: 1,
  },
  headerLeft: {
    fontWeight: "bold",
    backgroundColor: "#001F5F",
    color: "white",
    padding: 4,
    fontSize: 9,
    textAlign: "center",
    border: "1 solid black",
    flex: 2,
  },
  paragraph: { marginTop: 12, textAlign: "justify", fontSize: 10 },
});

const ScheduleAndContentSectionPDF = ({
  letter,
}: {
  letter: InvitationLetterI;
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>1. CRONOGRAMA Y CONTENIDO</Text>

      <View style={styles.row}>
        <Text style={styles.headerLeft}>CONTENIDO</Text>
        <View style={{ flex: 3, flexDirection: "row" }}>
          <Text style={styles.headerText}>ACTIVIDAD</Text>
          <Text style={styles.headerText}>FECHA</Text>
          <Text style={[styles.headerText, { borderRight: "1 solid black" }]}>
            HORA
          </Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={styles.contentCell}>{letter.content}</Text>

        <View style={styles.rightSide}>
          {letter.sessions.map((s, i) => (
            <View key={i} style={styles.innerRow}>
              <View style={styles.innerTableCell}>
                <Text>{s.activity}</Text>
              </View>
              <View style={styles.innerTableCell}>
                <Text>{s.date}</Text>
              </View>
              <View style={styles.innerTableCell}>
                <Text>
                  {s.startTime} - {s.endTime}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.paragraph}>
        Los contenidos mínimos del módulo al cual se la invita a participar
        pueden ser ampliados y mejorados siempre que cumpla con el enfoque del
        programa.
      </Text>
    </View>
  );
};

export default ScheduleAndContentSectionPDF;
