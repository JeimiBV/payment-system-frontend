"use client";

import { useRef, useState } from "react";
import { InvitationLetterI } from "@/types/invitationLetter";
import InvitationLetterHtml from "./InvitationLetterHtml";

export default function InvitationPreviewModal({
  carta,
  onClose,
}: {
  carta: InvitationLetterI;
  onClose: () => void;
}) {
  const printRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDownloadPDF = async () => {
    if (!printRef.current || isLoading) return;

    setIsLoading(true);

    try {
      const html2pdfModule = await import("html2pdf.js");
      const html2pdf = html2pdfModule.default || html2pdfModule;

      const opt = {
        margin: 10,
        filename: `CARTA DE INVITACION_${carta.to}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 3,
          useCORS: true,
        },
        jsPDF: {
          unit: "mm",
          format: "letter",
          orientation: "portrait",
        },
      };

      await new Promise((res) => setTimeout(res, 500));
      await html2pdf().set(opt).from(printRef.current).save();
    } catch (error) {
      console.error("Error al generar PDF:", error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-gray-100 rounded-lg shadow-xl w-full max-w-4xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">Previsualización</h2>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPDF}
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded disabled:opacity-50"
            >
              {isLoading ? "Generando PDF..." : "Descargar PDF"}
            </button>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 p-2"
            >
              ✕
            </button>
          </div>
        </div>

        <div ref={printRef} className="overflow-y-auto p-6 flex-1 bg-white">
          <InvitationLetterHtml letter={carta} />
        </div>
      </div>
    </div>
  );
}
