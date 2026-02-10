import { INotification } from "constant/interfaces";
import { IRoom, IShiftCalendar } from "types/staff";

export type DashboardResponse = {
  rooms: IRoom[];
  shifts_calendar: IShiftCalendar[];
  notifications: INotification[];
};
