"use client";

import {
  InvitationLetterI,
} from "@/types/invitationLetter";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import InvitationLetterDocument from "./InvitationDocument/InvitationLetterDocument";
import { useFetch } from "@/hooks/useFetch";

export default function InvitationPreviewModal({
  id,
  onClose,
}: {
  id: number;
  onClose: () => void;
}) {
  const {
    data: letter,
    loading,
    error,
  } = useFetch<InvitationLetterI>(
    `${process.env.NEXT_PUBLIC_API_URL}/invitation-letters/${id}`
  );

  if (loading)
    return <div className="p-4 text-white">Cargando vista previa...</div>;
  if (error || !letter || !letter.id)
    return <div className="p-4 text-red-500">Error al cargar la carta.</div>;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-10">
      <div className="bg-gray-900 rounded-lg shadow-xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-300">
            Vista Previa de la Carta
          </h2>
          <button
            onClick={onClose}
            className="text-gray-300 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>

        <div className="flex-1 overflow-hidden">
          <PDFViewer width="100%" height="100%">
            <InvitationLetterDocument letter={letter} />
          </PDFViewer>
        </div>

        <div className="p-4 border-t flex justify-end">
          <PDFDownloadLink
            document={<InvitationLetterDocument letter={letter} />}
            fileName={`CARTA DE INVITACION - ${letter.to}.pdf`}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-medium"
          >
            {({ loading }) => (loading ? "Generando..." : "Descargar PDF")}
          </PDFDownloadLink>
        </div>
      </div>
    </div>
  );
}
