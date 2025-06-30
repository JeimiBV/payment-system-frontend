import { InvitationLetterI } from "@/types/invitationLetter";
import { Eye, Trash2 } from "lucide-react";
import React from "react";

type Props = {
  letters: InvitationLetterI[] | null;
  onPreview: (id: number) => void;
  onDelete: (id: number) => void;
};

export const InvitationList = ({ letters, onPreview, onDelete }: Props) => {
  return (
    <div className="m-8 border border-gray-300 rounded shadow-sm overflow-hidden">
      <div className="overflow-x-auto w-full">
        <table className="min-w-full divide-y divide-gray-300">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Programa
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Módulo
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Docente
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Coordinador/a
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                Fecha
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {letters?.length ? (
              letters.map((letter) => (
                <tr key={letter.id}>
                  <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">
                    {letter.program}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap overflow-hidden text-ellipsis max-w-[200px]">
                    {letter.module}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {letter.from}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {letter.to}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">
                    {letter.date}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onPreview(letter.id)}
                        className="text-gray-600 hover:text-gray-900"
                        title="Ver carta"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => onDelete(letter.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Eliminar"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="px-6 py-5 text-center text-sm text-gray-500"
                >
                  No hay cartas registradas.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
