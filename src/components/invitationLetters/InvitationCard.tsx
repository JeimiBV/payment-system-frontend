import { InvitationLetterI } from "@/types/invitationLetter";
import Image from "next/image";
import React from "react";

type Props = {
  letters: InvitationLetterI[];
  onPreview: (id: number) => void;
};

export const InvitationCard = ({ letters, onPreview }: Props) => {
  return (
    <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
      {letters.map((letter) => (
        <div key={letter.id} className="shadow-sm rounded p-2 bg-gray-100 hover:bg-gray-200 transition-colors group cursor-pointer" onClick={() => onPreview(letter.id)}>
          <Image
            alt={letter.to}
            src={"/LetterPreview.jpg"}
            className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
            width={300}
            height={300}
            unoptimized
          />
          <div className="mt-4 flex flex-col text-gray-800">
              <p className="mt-1 text-sm">De: {letter.from}</p>
              <p className="mt-1 text-sm">Para: {letter.to}</p>
              <p className="mt-1 text-sm">{letter.module}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
