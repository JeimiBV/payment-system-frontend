"use client";

import { useState } from "react";
import { InvitationLetterI } from "@/types/invitationLetter";
import InvitationPreviewModal from "@/components/invitationLetters/InvitationPreviewModal";
import { useFetch } from "@/hooks/useFetch";
import { useRouter } from "next/navigation";
import { InvitationList } from "@/components/invitationLetters/InvitationTable";
import { del } from "@/lib/api";
import toast from "react-hot-toast";

export default function InvitationLetterPage() {
  const {
    data: letters = [],
    loading,
    error,
    refetch,
  } = useFetch<InvitationLetterI[]>(
    `${process.env.NEXT_PUBLIC_API_URL}/invitation-letters`
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLetter, setSelectedLetter] =
    useState<InvitationLetterI | null>(null);
  const navigate = useRouter().push;

  const handlePreview = (id: number) => {
    const carta = letters?.find((c) => c.id === id);
    if (carta) {
      setSelectedLetter(carta);
      setModalOpen(true);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await del<InvitationLetterI>(
        `${process.env.NEXT_PUBLIC_API_URL}/invitation-letters/${id}`
      );
      toast.success("Carta de invitación eliminada exitosamente");
      refetch();
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error al eliminar la carta"
      );
    }
  };

  if (loading) return <p>Cargando...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-4 mx-auto space-y-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col w-2/3">
          <h1 className="text-xl font-semibold text-gray-900">
            Cartas de invitación
          </h1>
          <p className="mt-2 text-sm text-gray-700">
            Lista de cartas generadas para docentes invitados.
          </p>
        </div>
        <div className="flex w-1/3 p-4 rounded gap-4">
          <input
            type="text"
            placeholder="Buscar por nombre del docente..."
            className=" p-2 border border-gray-300 rounded w-3/4"
            onChange={(e) => {
              console.log("Buscar:", e.target.value);
            }}
          />
          <button
            className="bg-blue-500 text-white rounded w-1/4"
            onClick={() => {
              navigate("/admin/invitation-letters/new");
            }}
          >
            Agregar
          </button>
        </div>
      </div>

      <InvitationList
        letters={letters}
        onPreview={handlePreview}
        onDelete={handleDelete}
      />

      {selectedLetter && modalOpen && (
        <InvitationPreviewModal
          id={selectedLetter.id}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}
