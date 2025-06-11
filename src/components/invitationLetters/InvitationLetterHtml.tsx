import { InvitationLetterI } from "@/types/invitationLetter";
import { formatAmountLiteral } from "@/utils/amountLiteral";
import Image from "next/image";

export default function InvitationLetterHtml({
  letter,
}: {
  letter: InvitationLetterI;
}) {
  const currentDate = new Date().toLocaleDateString("es-BO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <header
        className="flex mb-6 text-center border-b-2 pb-4"
        style={{
          borderColor: "#6B7280",
          color: "#1F2937",
        }}
      >
        <Image
          alt={letter.to}
          src={"/Logosigloxx.jpeg"}
          width={70}
          height={70}
          unoptimized
        />
        <div className="w-3/4 flex flex-col justify-center items-start ml-8 text-sm font-semibold">
          <h1 className="text-xl font-bold uppercase">
            UNIVERSIDAD NACIONAL SIGLO XX
          </h1>
          <p className="text-sm">ESCUELA DE POSTGRADO</p>
          <p className="text-sm">COCHABAMBA</p>
        </div>
      </header>
      <div
        className="text-[13px] max-w-3xl mx-auto p-8 leading-relaxed font-sans bg-white"
        style={{ color: "#111827" }}
      >
        <div className="text-right mb-6">
          <p>Cochabamba, {currentDate}</p>
          <p>
            <strong>ID:</strong> {letter.id}
          </p>
        </div>

        <div className="mb-">
          <p>
            <strong>A:</strong> {letter.to}
          </p>
          <p>
            <strong>De:</strong> {letter.from}
          </p>
          <p>
            <strong>COORDINADOR(A) DEL PROGRAMA</strong>
          </p>
          <p
            className="font-semibold underline uppercase mt-14"
            style={{ color: "#374151" }} // equivale a text-gray-700
          >
            {letter.program}
          </p>
          <p className="font-semibold underline mt-2 text-end">
            REF: INVITACIÓN PARA IMPARTIR DOCENCIA {letter.module}
          </p>
        </div>

        <div className="mb-6 space-y-4">
          <p>Estimado Docente:</p>
          <p className="text-justify">
            Como preámbulo, reciba usted el más cordial saludo y deseos de éxito
            en las labores que desempeña como profesional sobresaliente;
            conocedores de su amplia experiencia profesional y conocimientos
            académicos, nos permitimos hacerle la presente invitación para que
            pueda formar parte de nuestro selecto plantel docente, y pueda
            compartir sus conocimientos y experiencias.
          </p>
          <p className="text-justify">
            La Escuela de Negocios ESAM está avalada bajo convenio con la
            Universidad Nacional Siglo XX, seguros de contar con su valiosa
            participación, comparto el cronograma y el contenido mínimo del
            módulo, así como todo lo relacionado a la estructura de calificación
            y honorarios profesionales:
          </p>
        </div>
        <div className="mb-6">
          <h2 className="font-bold underline mb-2">
            1. CRONOGRAMA Y CONTENIDO
          </h2>
          <table className="w-full text-sm border border-collapse">
            <thead>
              <tr
                style={{
                  backgroundColor: "#001F5F",
                  color: "#FFFFFF",
                  textTransform: "uppercase",
                  textAlign: "center",
                }}
              >
                <th className="border-2 border-black px-2 py-1">Contenido</th>
                <th className="border-2 border-black px-2 py-1">Actividad</th>
                <th className="border-2 border-black px-2 py-1">Fecha</th>
                <th className="border-2 border-black px-2 py-1">Hora</th>
              </tr>
            </thead>
            <tbody>
              {letter.sessions.map((sesion, index) => (
                <tr key={index}>
                  {index === 0 && (
                    <td
                      rowSpan={letter.sessions.length}
                      className="border-2 px-2 py-1 align-top w-1/2 text-justify"
                    >
                      {letter.content}
                    </td>
                  )}
                  <td className="border-2 px-2 py-1 text-center uppercase w-1/6">
                    {sesion.activity}
                  </td>
                  <td className="border-2 px-2 py-1 text-center">
                    {sesion.date}
                  </td>
                  <td className="border-2 px-2 py-1 text-center">
                    {sesion.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Los contenidos mínimos del módulo al cual se la invita a participar
            pueden ser ampliados y mejorados siempre que cumpla con el enfoque
            del programa.
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-bold underline mb-2">2. METODOLOGÍA ACADÉMICA</h2>
          <ul className="list-disc pl-6 space-y-1 text-justify">
            <li>
              <strong>Plataforma Zoom </strong>(Plataforma sincrónica) donde se
              llevan a cabo las clases de manera semanal y en donde los
              posgraduantes realizan sus dudas, consultas e interactúan con el
              docente.
            </li>
            <li>
              <strong>Plataforma Moodle</strong> (Plataforma asincrónica) donde
              se realizan las actividades y evaluaciones hacia los
              posgraduantes, por ello a su persona se le asigna un usuario y
              contraseña, para ingresar a través de la siguiente URL (dirección
              de la plataforma):
              <br />
              <a
                href={letter.platformUrl}
                style={{ color: "#2563EB", textDecoration: "underline" }} // azul seguro hex de Tailwind blue-600
              >
                {letter.platformUrl}
              </a>
            </li>
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="font-bold underline mb-2">
            3. PLANIFICACIÓN ACADÉMICA
          </h2>
          <p>
            Deberá subir una semana antes de cada clase la siguiente
            documentación:
          </p>
          <ul className="list-disc pl-6 space-y-1 text-justify">
            <li>
              Plan global de la materia (Nombre del módulo, objetivos
              específicos de enseñanza, metodología, recursos didácticos y
              material bibliográfico).
            </li>
            <li>Diapositivas de la semana.</li>
            <li>
              Todo el Material bibliográfico de consulta (artículos, documentos
              referentes, enlaces, etc.).
            </li>
            <li>Todas las Actividades Evaluativas con solucionarios.</li>
            <li>Cápsulas resumen de videos.</li>
          </ul>
          <p className="italic">
            *Las actividades planificadas deberán estar orientadas a la práctica
            contextual real.
          </p>
        </div>

        <div className="mb-6">
          <h2 className="font-bold underline mb-2">
            4. METODOLOGÍA PARA LAS EVALUACIONES
          </h2>
          <p>
            <strong>
              Las calificaciones deben registrarse en la Plataforma Moodle
            </strong>
            de acuerdo al cronograma establecido de forma obligatoria, debiendo,
            además, enviar como respaldo la planilla de notas al
            <strong> Correo electrónico: </strong>
            <a
              href={letter.gradesEmail}
              style={{ color: "#2563EB", textDecoration: "underline" }}
            >
              {letter.gradesEmail}
            </a>
          </p>
        </div>

        <div className="mb-6 text-justify">
          <h2 className="font-bold underline mb-2">
            6. HONORARIOS PROFESIONALES
          </h2>
          <p>
            A la conclusión del módulo en fechas establecidas en cronograma de
            clases, deberá realizar la presentación de las actas 01, 02, 03, 04
            de manera obligatoria y 05 si corresponde, para realizar la
            solicitud de desembolso de honorarios de {letter.amount} Bs.{" "}
            {formatAmountLiteral(letter.amount, "es")}
            00/100 bolivianos (<strong>{letter.billingType}</strong>) los cuales
            serán depositados al número de cuenta que sea brindado por su
            persona para el abono en fechas {letter.paymentStartDate} o{" "}
            {letter.paymentEndDate} del mes. En caso de no presentar las actas,
            no se procede al cumplimiento del depósito en fechas estipuladas, es
            responsabilidad del docente cumplir las fechas para la efectuación
            de pago.
          </p>
          <p>
            Asimismo, aclarar que se enviará el formato de los informes y los
            mismos deberán ser firmados y enviados vía correo electrónico.
          </p>
          <p>
            <strong>Nota:</strong> Deberá emitir la factura correspondiente por
            los servicios prestados a favor de{" "}
            <strong>ESCUELA DE NEGOCIOS ESAM S.R.L. (NIT: 380096028)</strong>
            con el detalle: <strong>Servicios Profesionales</strong>.
          </p>
          <p>
            Para ello debe tener habilitado su NIT con la actividad CONSULTORES,
            SERVICIOS PROFESIONALES Y TÉCNICOS para la emisión de factura por
            Servicios Profesionales.
          </p>
          <p>
            Así mismo no queda exento a las invitaciones para validar proyectos
            en calidad de experto en pro de las mejoras de los planes
            curriculares.
          </p>
        </div>

        <p>Sin otro particular, me despido atentamente.</p>

        <div
          className="flex flex-col mt-4 text-center text-sm font-semibold pb-2"
          style={{
            background: "linear-gradient(to right, rgb(255,0,0), rgb(0,0,0))",
            paddingBottom: "4px",
            color: "rgb(31, 41, 55)",
          }}
        >
          <div className="bg-white">
            <p>AVENIDA RAMÓN RIVERO - PLAZUELA QUINTANILLA</p>
            <p>EDIFICIO LOS TIEMPOS | TORRE 1 - PISO 10 | CEL: +591 62671307</p>
          </div>
        </div>
      </div>
    </>
  );
}
