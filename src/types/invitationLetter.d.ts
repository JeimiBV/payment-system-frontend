export interface InvitationLetterI {
  id: number;
  date: string;
  from: string;
  to: string;
  program: string;
  module: string;
  billingType: string;
  content: string;
  amount: number;
  platformUrl: string;
  gradesEmail: string;
  sessions: InvitationLetterSessionI[];
}

export interface InvitationLetterSessionI {
  activity: string;
  date: string;
  startTime: string;
  endTime: string;
}

