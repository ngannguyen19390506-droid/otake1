import { SHIFT_TYPES } from "constant";
import { Dayjs } from "dayjs";
export type SelectedItem = {
  indexCol: string;
  date: string | Dayjs | null;
  nurseId: string;
  shiftType?: ShiftType;
  key: string;
  note?: string | null;
};

export type ShiftType = keyof typeof SHIFT_TYPES;
export type Shift = {
  id: number;
  created_at: string;
  updated_at: string;
  nurse_id: string;
  shift_type: ShiftType;
  date: string;
  note?: string | null;
};

export type ShiftManagement = {
  id: number;
  family_name: string;
  nurse_code: string;
  employment_type: string;
  note?: string | null;
  shifts: Shift[] | null;
};

export type TypeDataSubmitItem = {
  date: string;
  nurseId: number | string;
  shiftType: ShiftType;
  note?: string | null;
  isDelete: boolean; // if isDelete = true => the date will be deleted when submit else the date will be updated or added new
};

export type TypeDataSubmit = {
  [key: string]: {
    // key = nurse_id ex: 101
    [key: string]: TypeDataSubmitItem; // key = date ex: 2024-12-24
  };
};
