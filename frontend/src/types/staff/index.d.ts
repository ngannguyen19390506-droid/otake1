export interface ILatestMsg {
  content: string;
  created_at: string;
  id: number;
  read_at: any;
  receiver_id: number;
  receiver_type: string;
  room_id: number;
  sender_id: number;
  sender_type: string;
  updated_at: string;
}

export interface ISource {
  birth_date: string;
  building_name: string;
  cellphone_number?: string;
  city: string;
  created_at: string;
  district: string;
  family_name: string;
  first_name: string;
  first_name_kana: string;
  id: number;
  join_date: any;
  last_name: string;
  last_name_kana: string;
  my_number: any;
  name_kana: string;
  nurse_code: string;
  password: any;
  sex: string;
  status: string;
  street: string;
  telephone_number: string;
  updated_at: string;
  zipcode: string;
}

export interface ITarget {
  birth_date: string;
  building_name: any;
  cellphone_number: any;
  city: string;
  created_at: string;
  district: string;
  family_name: string;
  first_name: string;
  first_name_kana: string;
  id: number;
  join_date: any;
  last_name: string;
  last_name_kana: string;
  my_number: any;
  name_kana: string;
  nurse_code: string;
  password: any;
  sex: string;
  status: string;
  street: string;
  telephone_number: string;
  updated_at: string;
  zipcode: string;
}

export interface IRoom {
  id: number;
  is_unread: boolean;
  lastest_send_at: string;
  latest_msg: ILatestMsg;
  source: ISource;
  source_id: 102;
  source_type: string;
  target: ITarget;
  target_id: number;
  target_type: string;
}

export type IPatientStatus = "assigned" | "not_assign" | "not_enough_assign";

interface IShiftCalendarData {
  patient_id: number;
  patient_name: string;
  status: IPatientStatus;
}

interface IShiftCalendar {
  date: string;
  data: IShiftCalendarData[];
}

interface IScheduleDate {
  date: string;
  end_time: string;
  id: number;
  nurse: any;
  nurse_id: any;
  nursing_care_history: any;
  scheduleable: any;
  start_time: string;
  time_range: string;
}

interface PatientSchedule {
  time: string;
  schedules: Schedule[];
}

interface Schedule {
  created_at: string;
  is_history: boolean;
  label: string;
  patient_id: number;
  patient_name: string;
  nursing_care_history_id: string;
  service_name: string;
  schedule_date_id: string;
  scheduleable: {
    id: number;
    start_time: string;
    end_time: string;
  };
}
