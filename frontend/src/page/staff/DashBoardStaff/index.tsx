import { Flex, Spinner } from "@chakra-ui/react";
import apiFactory from "api";
import PageHeaderTitle from "component/PageHeaderTitle";
import { DATE_FORMAT, DATE_FORMAT_2 } from "constant/date";
import dayjs, { Dayjs, ConfigType } from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import DateChanger from "page/Shift/components/DateChanger";
import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { PatientSchedule, Schedule } from "types/admin";
import "./style.scss";
import {
  createSearchParams,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { isEmpty } from "lodash";
import ROUTES from "constant/routes";
import usePatientSchedules from "hook/usePatientSchedules";
import ScheduleCard, { CARD_HEIGHT, GAP_Y } from "component/ScheduleCard";
import { shiftOptions } from "page/Customer/CustomerDetail/CarePlan/constants";

// Use the plugins
dayjs.extend(utc);
dayjs.extend(timezone);

interface DateRange {
  startDate?: ConfigType;
  endDate?: ConfigType;
}

type ShiftManagementData = { shifts_calendar: PatientSchedule[] };

export default function DashBoardStaff() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [currentDate, setCurrentDate] = useState<Dayjs>(dayjs());
  const navigate = useNavigate();

  const { data, isFetching } = useQuery(
    ["shift-management", currentDate],
    () =>
      apiFactory.staffDashboard.getDashboard({
        date: currentDate.format(DATE_FORMAT),
      }),
    {
      enabled: !!currentDate,
    }
  );

  const { patientSchedules, scheduleTimes } = usePatientSchedules({
    patientSchedules: (data as ShiftManagementData)?.shifts_calendar,
  });

  const handleChangeCurrentDate = (date: Dayjs) => {
    setCurrentDate(date);
    navigate({
      pathname: window.location.pathname,
      search: createSearchParams({
        currentDate: date.format(DATE_FORMAT),
      }).toString(),
    });
  };

  const handleRouteToNursingCareRecord = (schedule: Schedule) => () => {
    if (!schedule?.patient_id) {
      return;
    }

    const params = {
      date: (currentDate as Dayjs).format(DATE_FORMAT_2),
      start_time:
        schedule?.history_start_time_format ?? schedule?.start_time_format,
      end_time: schedule?.history_end_time_format ?? schedule?.end_time_format,
      schedule_date_id: schedule?.schedule_date_id,
      scheduleable: `${schedule?.scheduleable?.id}`,
      type: "edit",
      division: "disability",
      patient: schedule?.patient_name,
      redirectPath: location.pathname + location.search,
    };

    navigate({
      pathname: `/${ROUTES.STAFF}/${ROUTES.NURSING_CARE}/${ROUTES.CREATE_RECORD_DAILY}/${schedule?.nursing_care_history_id}`,
      search: createSearchParams(params).toString(),
    });
  };
  useEffect(() => {
    const newDate = dayjs(searchParams.get("currentDate")).isValid()
      ? dayjs(searchParams.get("currentDate"))
      : dayjs();
    setCurrentDate(newDate);
  }, [searchParams.get("currentDate")]);

  return (
    <>
      <PageHeaderTitle
        title="実際登録"
        className="hidden lg:py-4 px-6 bg-white font-bold lg:block"
      />

      <div className="bg-white  overflow-x-auto  max-h-[calc(100vh-160px)] pb-[20px]">
        <div className="bg-[white] sticky top-0 z-20 pb-[10px] min-w-[1360px]">
          <DateChanger
            className="min-w-[1360px]"
            onChange={handleChangeCurrentDate}
          />

          <div className="pl-[90px] pt-[20px] min-w-[1360px] grid grid-cols-[auto_auto_auto_auto_auto_auto_auto_auto_auto]">
            {shiftOptions?.map(({ label }) => {
              return (
                <div className="text-[14px] min-w-[140px] h-[20px] border-r border-r-[#d9d9d9] flex items-center justify-center">
                  {label}
                </div>
              );
            })}
          </div>
        </div>

        {isFetching ? (
          <div className="w-full flex justify-center pt-[20px]">
            <Spinner color="#4759ff" />
          </div>
        ) : (
          <div className="flex mt-[20px]">
            <div className="min-w-[90px] flex flex-col gap-[10px] sticky left-0 z-10 bg-white pl-[10px]">
              {scheduleTimes?.map((item) => (
                <div className="text-[14px] h-[90px] w-[70px] flex justify-center items-center border border-[#d9d9d9] rounded-md p-[10px] sticky left-0 bg-white">
                  {item}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-[auto_auto_auto_auto_auto_auto_auto_auto_auto] gap-y-[10px] pb-[10px] w-full">
              {patientSchedules?.map((schedules) => {
                return (
                  <div className="flex flex-col min-w-[140px] relative">
                    {schedules?.map((schedule, scheduleIndex) => {
                      return (
                        <ScheduleCard
                          key={scheduleIndex}
                          name={schedule?.patient_name}
                          staffName={schedule?.nursing_staff?.family_name}
                          serviceName={schedule?.service_name}
                          onClick={handleRouteToNursingCareRecord(schedule)}
                          isHistory={schedule?.is_history}
                          numOfSections={schedule?.numOfSections}
                          style={{
                            top: schedule.offset * (CARD_HEIGHT + GAP_Y),
                          }}
                          className={`absolute left-[calc(50%-60px)]`}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
