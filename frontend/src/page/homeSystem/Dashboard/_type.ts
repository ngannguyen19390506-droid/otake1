import { IShiftCalendar } from "types/admin";

type UserHomeSystem = {
  created_at: string;
  encrypted_password: string;
  id: number;
  updated_at: string;
  user_code: string;
  user_name: string;
  user_type: string;
};

type NotificationItem = {
  content: string;
  created_at: string;
  deployment_date: string;
  id: number;
  notification_category: any;
  patient: any;
  poster: string;
  sender_id: number;
  sender_type: string;
  unread_count: number;
  user_home_system?: UserHomeSystem;
};

type ILatestMsg = {
  content: string;
  created_at: string;
  id: number;
  read_at?: string;
  receiver_id: number;
  receiver_type: string;
  room_id: number;
  sender_id: number;
  sender_type: string;
  updated_at: string;
};

type Room = {
  id: number;
  target_id: number;
  source_id: number;
  latest_msg: ILatestMsg;
  lastest_send_at: string;
  unread: boolean;
  source_type: string;
  target_type: string;
  source: {
    id: number;
    user_code: string;
    user_name: string;
    user_type: string;
    created_at: string;
    updated_at: string;
    family_name: string;
  };
  target: {
    id: number;
    user_code: string;
    user_name: string;
    user_type: string;
    created_at: string;
    updated_at: string;
    family_name: string;
  };
  is_unread: boolean;
};

type DashboardResponse = {
  rooms: Room[];
  rooms_unread_count: number;
  notifications: NotificationItem[];
  shifts_calendar: IShiftCalendar[];
};

export type { DashboardResponse, NotificationItem, Room };
