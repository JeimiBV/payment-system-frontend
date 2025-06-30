"use client";

import { InvitationLetterI } from "@/types/invitationLetter";
import { InputField } from "../ui/Input";
import { useFieldArray, useForm } from "react-hook-form";
import { Plus, X } from "lucide-react";

interface Props {
  defaultValues?: Partial<InvitationLetterI>;
  onSubmit: (data: InvitationLetterI) => void;
}

export default function InvitationLetterForm({
  defaultValues = {},
  onSubmit,
}: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<InvitationLetterI>({
    defaultValues: {
      id: 0,
      date: Date.now().toString(),
      amount: 0,
      from: "",
      to: "",
      program: "",
      module: "",
      billingType: "",
      gradesEmail: "",
      platformUrl: "",
      content: "",
      sessions: [{ activity: "", date: "", startTime: "", endTime: "" }],
      ...defaultValues,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "sessions",
  });

  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-lg overflow-hidden"
      >
        <div className="col-span-2 p-6 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              Información general
            </h2>
            <p className="text-sm text-gray-500">
              Completa los datos para generar la carta de invitación.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              type="date"
              label="Fecha"
              name="date"
              register={register}
              error={errors.date?.message}
            />
            <InputField
              type="number"
              label="Monto"
              name="amount"
              register={register}
              error={errors.amount?.message}
            />
            <InputField
              label="Coordinador/a del programa"
              name="from"
              register={register}
              error={errors.from?.message}
            />
            <InputField
              label="Docente a Invitar"
              name="to"
              register={register}
              error={errors.to?.message}
            />
            <InputField
              label="Programa"
              name="program"
              register={register}
              error={errors.program?.message}
              className="col-span-2"
            />
            <InputField
              label="Módulo"
              name="module"
              register={register}
              error={errors.module?.message}
              className="col-span-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">
              Tipo de facturación
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="Con Factura"
                {...register("billingType")}
                className="radio"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">
                Con Factura
              </span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                value="Sin Factura"
                {...register("billingType")}
                className="radio"
              />
              <span className="ml-2 text-sm font-medium text-gray-700">
                Sin Factura
              </span>
            </label>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700">
              Contenido mínimo del cronograma
            </label>
            <textarea
              {...register("content")}
              className="px-4 py-2 rounded-xl border shadow-sm focus:outline-none transition-all w-full pr-10 text-gray-800 border-gray-300 focus:ring-2 focus:ring-gray-300 focus:border-gray-300 h-32 resize-none"
              placeholder="Contenido de la carta"
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Dirección de Plataforma"
              name="platformUrl"
              register={register}
              error={errors.platformUrl?.message}
            />
            <InputField
              label="Correo para enviar calificaciones"
              name="gradesEmail"
              register={register}
              error={errors.gradesEmail?.message}
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Sesiones</h3>

            {fields.map((field, index) => (
              <div key={field.id} className="flex items-center gap-4">
                <InputField
                  label="Actividad"
                  name={`sessions.${index}.activity`}
                  register={register}
                  error={errors.sessions?.[index]?.activity?.message}
                />
                <InputField
                  type="date"
                  label="Fecha"
                  name={`sessions.${index}.date`}
                  register={register}
                  error={errors.sessions?.[index]?.date?.message}
                />

                <InputField
                  type="time"
                  label="Hora Inicio"
                  name={`sessions.${index}.startTime`}
                  register={register}
                  error={errors.sessions?.[index]?.startTime?.message}
                />

                <InputField
                  type="time"
                  label="Hora Fin"
                  name={`sessions.${index}.endTime`}
                  register={register}
                  error={errors.sessions?.[index]?.endTime?.message}
                />
                <span
                  className="mt-6 cursor-pointer"
                  onClick={() => remove(index)}
                >
                  <X
                    className=" text-red-600 hover:text-red-600"
                    width={15}
                    height={15}
                  />
                </span>
              </div>
            ))}
            <span
              className="cursor-pointer text-gray-800"
              onClick={() =>
                append({ activity: "", date: "", startTime: "", endTime: "" })
              }
            >
              <Plus className="inline mr-1" />
              <span className="text-sm font-medium text-gray-700">
                Agregar sesión
              </span>
            </span>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-md"
            >
              Guardar carta
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
