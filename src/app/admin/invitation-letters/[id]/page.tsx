"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getLetterById, updateLetter } from "@/lib/api/invitationLetter";
import InvitationLetterForm from "@/components/invitationLetters/InvitationForm";

export default function EditInvitationLetter() {
  const router = useRouter();
  const { id } = useParams();
  const [letter, setLetter] = useState(null);

  useEffect(() => {
    getLetterById(id).then(setLetter);
  }, [id]);

  const handleSubmit = async (data) => {
    await updateLetter(id, data);
    router.push("/admin/invitation-letters");
  };

  if (!letter) return <div>Cargando...</div>;

  return (
    <div>
      <h2 className="text-lg font-bold">Editar Carta</h2>
      <InvitationLetterForm defaultValues={letter} onSubmit={handleSubmit} />
    </div>
  );
}
