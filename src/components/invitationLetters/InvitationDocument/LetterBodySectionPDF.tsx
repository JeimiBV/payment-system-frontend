import { InvitationLetterI } from "@/types/invitationLetter";
import { formatAmountLiteral } from "@/utils/amountLiteral";
import { Link, StyleSheet, Text, View } from "@react-pdf/renderer";

export default function LetterBodySectionPDF({
  letter,
}: {
  letter: InvitationLetterI;
}) {
  const styles = StyleSheet.create({
    section: {
      marginBottom: 12,
      fontSize: 10,
    },
    heading: {
      fontWeight: "bold",
      textDecoration: "underline",
      marginBottom: 6,
    },
    list: {
      marginLeft: 12,
      marginBottom: 6,
    },
    listItem: {
      marginBottom: 4,
      textAlign: "justify",
    },
    bold: {
      fontWeight: "bold",
    },
    italic: {
      fontStyle: "italic",
    },
    link: {
      color: "blue",
      textDecoration: "underline",
    },
    subList: {
      paddingLeft: 11,
      marginTop: 2,
    },
    subListItem: {
      fontSize: 9,
      marginBottom: 2,
      textAlign: "justify",
    },
    paragraph: {
      marginBottom: 8,
      textAlign: "justify",
    },
  });

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>2. METODOLOGÍA ACADÉMICA</Text>
      <View style={styles.listItem}>
        <Text>
          • <Text style={styles.bold}>Plataforma Zoom</Text> (Plataforma
          sincrónica) donde se llevan a cabo las clases de manera semanal y en
          donde los posgraduantes realizan sus dudas, consultas e interactúan
          con el docente.
        </Text>
      </View>
      <View style={styles.listItem}>
        <Text>
          • <Text style={styles.bold}>Plataforma Moodle</Text> (Plataforma
          asincrónica) donde se realizan las actividades y evaluaciones hacia
          los posgraduantes, por ello a su persona se le asigna un usuario y
          contraseña, para ingresar a través de la siguiente URL (dirección de
          la plataforma):
        </Text>
        <Link src={letter.platformUrl} style={styles.link}>
          {letter.platformUrl}
        </Link>
      </View>

      <Text style={styles.heading}>3. PLANIFICACIÓN ACADÉMICA</Text>
      <Text>
        Deberá subir una semana antes de cada clase la siguiente documentación:
      </Text>
      <View style={styles.list}>
        {[
          "Plan global de la materia (Nombre del módulo, objetivos específicos de enseñanza, metodología, recursos didácticos y material bibliográfico).",
          "Diapositivas de la semana.",
          "Todo el Material bibliográfico de consulta (artículos, documentos referentes, enlaces, etc.).",
          "Todas las Actividades Evaluativas con solucionarios.",
          "Cápsulas resumen de videos.",
        ].map((item, idx) => (
          <Text key={idx} style={styles.listItem}>
            • {item}
          </Text>
        ))}
      </View>
      <Text style={styles.italic}>
        *Las actividades planificadas deberán estar orientadas a la práctica
        contextual real.
      </Text>

      <Text style={styles.heading}>4. METODOLOGÍA PARA LAS EVALUACIONES</Text>
      <Text>
        <Text style={styles.bold}>
          Las calificaciones deben registrarse en la Plataforma Moodle
        </Text>{" "}
        de acuerdo al cronograma establecido de forma obligatoria, debiendo,
        además, enviar como respaldo la planilla de notas al{" "}
        <Text style={styles.bold}>Correo electrónico:</Text>
        <Link src={`mailto:${letter.gradesEmail}`} style={styles.link}>
          {letter.gradesEmail}
        </Link>
      </Text>
      <Text style={styles.heading}>5. OBLIGACIONES DEL DOCENTE</Text>
      <View style={styles.list}>
        {[
          "Deberá enviar su Hoja de Vida documentada (grados académicos, títulos y certificados), fotocopia del CI, para la carpeta académica de la Universidad Nacional Siglo XX, en formato pdf.",
          "Presentar el plan global en la primera clase del módulo correspondiente.",
        ].map((item, idx) => (
          <Text key={idx} style={styles.listItem}>
            • {item}
          </Text>
        ))}

        <View style={{ marginBottom: 4 }}>
          <Text style={styles.listItem}>• Presentar las siguientes ACTAS:</Text>
          <View style={styles.subList}>
            {[
              "Acta 01. Formato plan académico modular (presentar a los participantes y subirlo a la plataforma el primer día de clases).",
              "Acta 02. Plan de Desarrollo Curricular (redacción en tiempo pasado del cumplimento de la primera acta).",
              "Acta 03. Planilla de Acta de Notas (calificaciones finales APROBADOS Y REPROBADOS).",
              "Acta 04. Desarrollo Curricular de Notas (las columnas pueden ser modificadas acorde a las actividades calificadas).",
              "Acta 05. Planilla de Acta de Notas de Segunda Instancia. En caso de reprobaciones los maestrantes se sujetan a la segunda instancia con la actividad designada por el docente, el plazo de la segunda instancia es de 3 a 5 días máximo, (nota única de 71 puntos).",
            ].map((subItem, subIdx) => (
              <Text key={subIdx} style={styles.subListItem}>
                • {subItem}
              </Text>
            ))}
          </View>
        </View>

        {[
          "Las actas deben presentarse de acuerdo al cronograma. El incumplimiento de esta cláusula deshabilita al docente para seguir dentro del plantel docente.",
          "En caso de que surja algún inconveniente que impida su presencia en el desarrollo del módulo, deberá enviar su reemplazo con una preparación académica igual o superior a la suya, con el fin de velar la calidad académica que la Universidad imparte a los postgraduantes.",
          "Es obligación del Docente gestionar las actividades en plataforma Moodle, interactuar y responder a las dudas del posgraduante.",
          "Al finalizar el módulo, el docente estará sujeto a la evaluación registrada por los posgaduantes, otorgando al docente una valoración cuali cuanti que permita al docente mejorar las competencias pedagógicas y su recontratación.",
          "No queda exento a las invitaciones para validar proyectos en calidad de experto en pro de las mejoras de los planes curriculares.",
        ].map((item, idx) => (
          <Text key={idx + 100} style={styles.listItem}>
            • {item}
          </Text>
        ))}
      </View>

      <Text style={styles.heading}>6. HONORARIOS PROFESIONALES</Text>
      <Text style={styles.paragraph}>
        A la conclusión del módulo en fechas establecidas en cronograma de
        clases, deberá realizar la presentación de las actas 01, 02 ,03, 04 de
        manera obligatoria y 05 si corresponde, para realizar la solicitud de
        desembolso de honorarios de {letter.amount} Bs.{" "}
        {formatAmountLiteral(letter.amount, "es")} {" "}
        00/100 bolivianos (<Text style={styles.bold}>{letter.billingType}</Text>
        ) los cuales serán depositados al número de cuenta que sea brindado por
        su persona para el abono en fechas 20 o 30 del mes. En caso de no presentar las actas, no
        se procede al cumplimiento del depósito en fechas estipuladas, es
        responsabilidad del docente cumplir las fechas para la efectuación de
        pago.
      </Text>
      <Text style={styles.paragraph}>
        Asimismo, aclarar que se enviará el formato de los informes y los mismos
        deberán ser firmados y enviados vía correo electrónico.
      </Text>
      <Text style={styles.paragraph}>
        <Text style={styles.bold}>Nota:</Text> Deberá emitir la factura
        correspondiente por los servicios prestados a favor de{" "}
        <Text style={styles.bold}>
          ESCUELA DE NEGOCIOS ESAM S.R.L. (NIT: 380096028)
        </Text>{" "}
        con el detalle: <Text style={styles.bold}>Servicios Profesionales</Text>
        .
      </Text>
      <Text style={styles.paragraph}>
        Para ello debe tener habilitado su NIT con la actividad CONSULTORES,
        SERVICIOS PROFESIONALES Y TÉCNICOS para la emisión de factura por
        Servicios Profesionales.
      </Text>
      <Text style={styles.paragraph}>
        Así mismo no queda exento a las invitaciones para validar proyectos en
        calidad de experto en pro de las mejoras de los planes curriculares.
      </Text>
      <Text>Sin otro particular, me despido atentamente.</Text>
    </View>
  );
}
