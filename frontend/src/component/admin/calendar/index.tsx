import { useState } from "react";
import { Calendar } from "antd";
import type { CellRenderInfo } from "rc-picker/lib/interface";
import styled from "@emotion/styled";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import type { Dayjs } from "dayjs";
import ROUTES from "constant/routes";

interface ICalendarProps {}
let dataTest = [
  {
    dayRegister: 8,
    listData: [
      {
        totalShift: "10/10",
        totalHours: "17.30",
      },
    ],
  },
  {
    dayRegister: 19,
    listData: [
      {
        totalShift: "10/10",
        totalHours: "17.30",
      },
    ],
  },
];
const CalendarCustom = () => {
  const getListData = (value: Dayjs) => {
    let listData;
    switch (value.date()) {
      case 8:
        listData = [
          { totalShift: "10/10", totalHours: "17時間30分", isFull: true },
        ];
        break;
      case 10:
        listData = [
          { totalShift: "10/10", totalHours: "17時間30分", isHalf: true },
        ];
        break;
      case 15:
        listData = [{ totalShift: "10/10", totalHours: "17時間30分" }];
        break;
      default:
    }
    return listData || [];
  };
  const dateCellRender = (value: Dayjs) => {
    const listData = getListData(value);
    return (
      <div className=" top-0 text-[#000000] text-[12px] leading-[17px]">
        {listData.map((item: any) => (
          <div
            className={`absolute top-0 z-[-1] w-full h-full pt-[12px] pl-[8px] ${
              item?.isFull ? "bg-[#1AD633]" : item?.isHalf ? "bg-[#FFFF00]" : ""
            }`}
          >
            <p>{item?.totalShift}</p>
            <p>{item?.totalHours}</p>
          </div>
        ))}
      </div>
    );
  };
  const getMonthData = (value: Dayjs) => {
    if (value.month() === 8) {
      return 1394;
    }
  };

  const monthCellRender = (value: Dayjs) => {
    const num = getMonthData(value);
    return num ? (
      <div className="notes-month">
        <section>{num}</section>
        <span>Backlog number</span>
      </div>
    ) : null;
  };
  const cellRender = (current: Dayjs, info: CellRenderInfo<Dayjs>) => {
    if (info.type === "date") return dateCellRender(current);
    if (info.type === "month") return monthCellRender(current);
    return info.originNode;
  };
  const customDayInWeekend: any = {
    lang: {
      locale: "ja_JP",
      shortWeekDays: ["日", "月", "火", "水", "木", "金", "土"],
    },
  };

  const CustomHeader = ({ value, handlePrevMonth, handleNextMonth }: any) => (
    <div className="flex absolute top-[11px] left-[150px] justify-start items-center gap-5 mb-10">
      <LeftOutlined
        className="p-1 border border-solid border-current rounded text-[10px] h-[24px] w-[24px] flex items-center justify-center"
        onClick={() =>
          handlePrevMonth(value.clone().month(+value.format("MM") - 2))
        }
      />
      <span className="text-black">{value.format("YYYY/MM")}</span>
      <RightOutlined
        className="p-1 border border-solid border-current rounded text-[10px] h-[24px] w-[24px] flex items-center justify-center"
        onClick={() =>
          handleNextMonth(value.clone().month(+value.format("MM")))
        }
      />
    </div>
  );
  const [value, setValue] = useState();
  const navigate = useNavigate();
  const onSelectDay = (newValue: any, mode: any) => {
    // console.log('newValue', newValue)
    // console.log('moment(newValue)', new Date(newValue))
    // console.log("newValue", moment(new Date(newValue)).format('YYYY/MM/DD'))
    const newDate = moment(new Date(newValue)).format("YYYY/MM/DD");
    setValue(newValue);

    if (mode.source === "date") {
      // console.log('newValue', newValue)
      // console.log('mode', mode.source)
      if (newDate.includes("06/01")) {
        navigate(`${ROUTES.RECORD}/${ROUTES.HISTORY}/${ROUTES.DAILY}`, {
          state: new Date(newValue),
        });
      }
    }
  };

  return (
    <CalendarCustomStyle
      // fullCellRender={(value) => <div className="h-[92px] pt-[12px] pr-[9px]">{dayjs(value).format('D')}</div>}
      cellRender={cellRender}
      headerRender={(props) => {
        return (
          <CustomHeader
            value={props.value}
            handlePrevMonth={props.onChange}
            handleNextMonth={props.onChange}
          />
        );
      }}
      onSelect={onSelectDay}
      locale={customDayInWeekend}
    />
  );
};

export default CalendarCustom;

export const CalendarCustomStyle = styled(Calendar)`
  font-family: var(--primary-font-family);
  td > div {
    font-size: 13px;
  }
  th,
  td {
    border: 1px solid black !important;
    font-weight: 700 !important;
  }
  th {
    padding: 4.5px 4px !important;
    text-align: left;
    font-size: 15px !important;
    &:first-child {
      color: red;
    }
    &:last-child {
      color: #5c85b0;
    }
  }
  .ant-radio-group {
    display: none;
  }
  .ant-picker-calendar-header {
    justify-content: flex-start;
  }
  thead > tr {
    height: 28px;
    > th {
      background: var(--secondary-color);
      height: 28px;
      font-size: 14px !important;
    }
  }
  .ant-picker-calendar-date {
    margin: 0 !important;
    padding: 0 !important;
    border-top: none !important;
  }
  .ant-picker-calendar-date-today {
    border-top: 2px solid #1677ff !important;
  }
  .ant-picker-calendar-date-value {
    padding-top: 12px !important;
    padding-right: 8px !important;
  }
`;
