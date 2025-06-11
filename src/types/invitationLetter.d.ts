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
  sessions: {
    activity: string;
    date: string;
    time: string;
  }[];
  paymentStartDate: string;
  paymentEndDate: string;
}
