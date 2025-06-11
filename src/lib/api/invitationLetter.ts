import { InvitationLetter } from "@/types/invitationLetter";

const API_URL = "/api/invitation-letters";

export const getLetters = async (): Promise<InvitationLetter[]> => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getLetterById = async (id: string): Promise<InvitationLetter> => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

export const createLetter = async (data: InvitationLetter) => {
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const updateLetter = async (id: string, data: InvitationLetter) => {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteLetter = async (id: string) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};
