"use client";

import InvitationLetterForm from "@/components/invitationLetters/InvitationForm";
import { createLetter } from "@/lib/api/invitationLetter";
import { useRouter } from "next/navigation";

export default function NewInvitationLetter() {
  const router = useRouter();

  const handleSubmit = async (data) => {
    await createLetter(data);
    router.push("/admin/invitation-letters");
  };

  return (
    <div>
      <h2 className="text-lg font-bold">Nueva Carta de Invitación</h2>
      <InvitationLetterForm onSubmit={handleSubmit} />
    </div>
  );
}
