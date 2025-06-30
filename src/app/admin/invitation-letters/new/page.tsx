"use client";

import InvitationLetterForm from "@/components/invitationLetters/InvitationForm";
import { post } from "@/lib/api";
import { InvitationLetterI } from "@/types/invitationLetter";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function NewInvitationLetter() {
  const router = useRouter();

  const handleSubmit = async (data: InvitationLetterI) => {
    try {
      await post<InvitationLetterI>(
        `${process.env.NEXT_PUBLIC_API_URL}/invitation-letters`,
        data
      );
      router.push("/admin/invitation-letters");
      toast.success("Carta de invitación creada exitosamente");
    } catch (err) {
      console.error("Error al crear la carta:", err);
      toast.error("Ocurrió un error al guardar la carta.");
    }
  };

  return (
    <div className="p-10 bg-gray-100">
      <InvitationLetterForm onSubmit={handleSubmit} />
    </div>
  );
}
