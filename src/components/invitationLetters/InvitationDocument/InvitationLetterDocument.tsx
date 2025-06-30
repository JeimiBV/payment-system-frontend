import { InvitationLetterI } from "@/types/invitationLetter";
import { Document } from "@react-pdf/renderer";
import LetterHeaderSectionPDF from "./LetterHeaderSectionPDF";
import ScheduleAndContentSectionPDF from "./ScheduleAndContentSectionPDF";
import LetterBodySectionPDF from "./LetterBodySectionPDF";
import { PageWithHeader } from "./PageWithHeader";

export default function InvitationLetterDocument({
  letter,
}: {
  letter: InvitationLetterI;
}) {
  const currentDate = new Date().toLocaleDateString("es-BO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Document>
      <PageWithHeader>
        <LetterHeaderSectionPDF currentDate={currentDate} letter={letter} />
        <ScheduleAndContentSectionPDF letter={letter} />
        <LetterBodySectionPDF letter={letter} />
      </PageWithHeader>
    </Document>
  );
}
