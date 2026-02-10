type Contact = {
  key: string;
  id: string;
  userId: number;
  nurseId: number;
  lastSendTime: string;
  unread: boolean;
  firstNameKana: string;
  lastNameKana: string;

  name: string;
  time: string;
};

type Message = {
  key: string;
  id: string;
  isGuest: boolean;
  name: string;
  time: string;
  date: string;
  content: string;
};

export type { Contact, Message };
