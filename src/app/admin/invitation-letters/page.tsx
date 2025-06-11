"use client";

import { useState } from "react";
import { InvitationCard } from "@/components/invitationLetters/InvitationCard";
import { InvitationLetterI } from "@/types/invitationLetter";
import InvitationPreviewModal from "@/components/invitationLetters/InvitationPreviewModal";

const datosEjemplo: InvitationLetterI[] = [
  {
    id: 1,
    date: "2023-10-01",
    from: "Anahi Daniela Vega Rojas",
    to: "Jeimi Barral",
    program:
      "MAESTRÍA EN DERECHO NOTARIAL Y REGISTRAL E INMOBILIARIO (V1 G1 2023 S23 U9)",
    module:
      "Módulo 0: Gestión de Tecnologías de la Información Aplicadas a la Educación",
    billingType: "Con Factura",
    content:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
    amount: 1500,
    platformUrl: "https://example.com/platform",
    gradesEmail: "anahi.vega@esam.edu.bo",
    sessions: [
      {
        activity: "Sesión 1: Introducción a las TIC",
        date: "2023-10-05",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 2: Herramientas digitales para la educación",
        date: "2023-10-12",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 3: Evaluación y calificación en entornos digitales",
        date: "2023-10-19",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 4: Uso de plataformas educativas",
        date: "2023-10-26",
        time: "18:00 - 20:00",
      },
    ],
    paymentStartDate: "2023-10-01",
    paymentEndDate: "2023-10-31",
  },
  {
    id: 2,
    date: "2023-10-02",
    from: "Carlos Pérez",
    to: "Jeimi Barral Valverde",
    program:
      "MAESTRÍA EN DERECHO NOTARIAL Y REGISTRAL E INMOBILIARIO (V1 G1 2023 S23 U9)",
    module: "Módulo 1: Derecho Notarial",
    billingType: "Sin Factura",
    content: "Contenido mínimo del módulo y estructura de calificación.",
    amount: 1200,
    platformUrl: "https://example.com/platform",
    gradesEmail: "carlos.perez@esam.edu.bo",
    sessions: [
      {
        activity: "Sesión 1: Introducción al Derecho Notarial",
        date: "2023-10-06",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 2: Actos notariales y su validez",
        date: "2023-10-13",
        time: "18:00 - 20:00",
      },
    ],
    paymentStartDate: "2023-10-02",
    paymentEndDate: "2023-10-30",
  },
  {
    id: 3,
    date: "2023-10-03",
    from: "María López",
    to: "Jeimi Alejandra Barral Valverde",
    program:
      "MAESTRÍA EN DERECHO NOTARIAL Y REGISTRAL E INMOBILIARIO (V1 G1 2023 S23 U9)",
    module: "Módulo 2: Derecho Registral",
    billingType: "Con Factura",
    content: "Contenido mínimo del módulo y estructura de calificación.",
    amount: 1300,
    platformUrl: "https://example.com/platform",
    gradesEmail: "maria.lopez@esam.edu.bo",
    sessions: [
      {
        activity: "Sesión 1: Introducción al Derecho Registral",
        date: "2023-10-07",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 2: Procedimientos registrales",
        date: "2023-10-14",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 3: Efectos de los actos registrales",
        date: "2023-10-21",
        time: "18:00 - 20:00",
      },
      {
        activity: "Sesión 4: Casos prácticos en Derecho Registral",
        date: "2023-10-28",
        time: "18:00 - 20:00",
      },
    ],
    paymentStartDate: "2023-10-03",
    paymentEndDate: "2023-10-31",
  },
];

export default function InvitationLetterPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLetter, setSelectedLetter] =
    useState<InvitationLetterI | null>(null);

  const handlePreview = (id: number) => {
    const carta = datosEjemplo.find((c) => c.id === id);
    if (carta) {
      setSelectedLetter(carta);
      setModalOpen(true);
    }
  };

  return (
    <div className="p-4 mx-auto space-y-5">
      <div className="flex flex-col">
        <h1 className="text-xl font-semibold text-gray-900">
          Cartas de invitación
        </h1>
        <p className="mt-2 text-sm text-gray-700">
          Lista de cartas generadas para docentes invitados.
        </p>
      </div>

      <InvitationCard letters={datosEjemplo} onPreview={handlePreview} />

      {selectedLetter && modalOpen && (
        <InvitationPreviewModal
          carta={selectedLetter}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
