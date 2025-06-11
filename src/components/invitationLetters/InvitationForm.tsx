"use client";

import { InvitationLetterI } from "@/types/invitationLetter";
import { useForm } from "react-hook-form";

interface Props {
  defaultValues?: Partial<InvitationLetterI>;
  onSubmit: (data: InvitationLetterI) => void;
}

export default function InvitationLetterForm({
  defaultValues = {},
  onSubmit,
}: Props) {
  const { register, handleSubmit } = useForm<InvitationLetterI>({
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label>Docente</label>
        <input {...register("to")} className="input" required />
      </div>
      <div>
        <label>Programa</label>
        <input {...register("program")} className="input" required />
      </div>
      <div>
        <label>Módulo</label>
        <input {...register("module")} className="input" required />
      </div>
      <div>
        <label>Tipo de facturación</label>
        <select {...register("billingType")} className="input">
          <option value="Con Factura">Con Factura</option>
          <option value="Sin Factura">Sin Factura</option>
        </select>
      </div>
      <div>
        <label>Monto</label>
        <input
          type="number"
          {...register("amount")}
          className="input"
          required
        />
      </div>
      <div>
        <label>Contenido mínimo</label>
        <textarea {...register("content")} className="input" required />
      </div>
      <button type="submit" className="btn btn-primary">
        Guardar
      </button>
    </form>
  );
}
