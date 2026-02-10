import { Calendar, Tabs } from "antd";
import styled from "@emotion/styled";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import moment from "moment";
import ROUTES from "constant/routes";
import { useEffect, useState } from "react";
import queryString from "query-string";

const CalendarPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  //--- State
  const [month, setMonth] = useState(dayjs(new Date()).format("YYYY/MM"));
  const [monthStaff, setMonthStaff] = useState(
    dayjs(new Date()).format("YYYY/MM")
  );
  const [tabIndex, setTabIndex] = useState("1");

  const queryObj: any = queryString.parse(location.search);

  const customDayInWeekend: any = {
    lang: {
      locale: "ja_JP",
      shortWeekDays: ["日", "月", "火", "水", "木", "金", "土"],
    },
  };

  const CustomHeader = ({ value, handlePrevMonth, handleNextMonth }: any) => (
    <div className="flex justify-start items-center gap-5 mb-10">
      <LeftOutlined
        className="p-1 border border-solid border-current rounded text-[10px] h-[24px] w-[24px] flex items-center justify-center"
        onClick={() => {
          handlePrevMonth(value.clone().month(+value.format("MM") - 2));
          // setMonth(dayjs(value.clone().month(+value.format("MM") - 2)).format("YYYY/MM"))
        }}
      />
      <span className="text-black">{value.format("YYYY/MM")}</span>
      <RightOutlined
        className="p-1 border border-solid border-current rounded text-[10px] h-[24px] w-[24px] flex items-center justify-center"
        onClick={() => {
          handleNextMonth(value.clone().month(+value.format("MM")));
          // setMonth(dayjs(value.clone().month(+value.format("MM"))).format("YYYY/MM"))
        }}
      />
    </div>
  );
  // const [value, setValue]: any = useState(new Date());

  const onSelectDay = (newValue: any, mode: any) => {
    const newDate = moment(new Date(newValue)).format("YYYY/MM/DD");

    if (mode.source === "date") {
      const dateTime = new Date(newDate).getDate();
      // if (dateTime === new Date().getDate()) {

      // }
      navigate({
        pathname: `/${ROUTES.ADMIN}/${ROUTES.NURSING_CARE}/${ROUTES.RECORDDAILYADMIN}`,
        search: `?date=${newDate}&tab=1`,
      });
    }
  };

  // const onSelectStaff = (newValue: any, mode: any) => {
  //   const newDate = moment(new Date(newValue)).format("YYYY/MM/DD");

  //   if (mode.source === "date") {
  //     const dateTime = new Date(newDate).getDate();
  //     navigate({
  //       pathname: `/${ROUTES.ADMIN}/${ROUTES.NURSING_CARE}/${ROUTES.RECORDDAILYADMIN}`,
  //       search: `?date=${newDate}&tab=2`,
  //     });
  //   }
  // };

  const renderTabContent = (
    <div className="pt-[8px]">
      <CalendarCustom
        fullCellRender={(value) => (
          <div className="h-[92px] pt-[12px] pr-[9px]">
            {dayjs(value).format("D")}
          </div>
        )}
        headerRender={(props) => {
          setMonth(props.value.format("YYYY/MM"));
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
    </div>
  );

  // const renderTabStaffContent = (
  //   <div className="pt-[8px]">
  //     <CalendarCustom
  //       fullCellRender={(value) => (
  //         <div className="h-[92px] pt-[12px] pr-[9px]">
  //           {dayjs(value).format("D")}
  //         </div>
  //       )}
  //       headerRender={(props) => {
  //         setMonthStaff(props.value.format("YYYY/MM"))
  //         return (
  //           <CustomHeader
  //             value={props.value}
  //             handlePrevMonth={props.onChange}
  //             handleNextMonth={props.onChange}
  //           />
  //         );
  //       }}
  //       onSelect={onSelectStaff}
  //       locale={customDayInWeekend}
  //     />
  //   </div>
  // );

  const items = [
    {
      key: "1",
      label: "お客様",
      children: renderTabContent,
    },
    // {
    //   key: "2",
    //   label: "介護スタッフ",
    //   children: renderTabStaffContent,
    // },
  ];

  const onChange = (key: string) => {
    setTabIndex(key);
  };

  useEffect(() => {
    if (queryObj) {
      setTabIndex(queryObj.tab);
    }
  }, []);

  return (
    // <LayoutBody>
    //   <CalendarCustom
    //     fullCellRender={(value) => <div className="h-[92px] pt-[12px] pr-[9px]">{dayjs(value).format('D')}</div>}
    //     headerRender={(props) => {
    //       return (
    //         <CustomHeader
    //           value={props.value}
    //           handlePrevMonth={props.onChange}
    //           handleNextMonth={props.onChange}
    //         />
    //       );
    //     }}
    //     onSelect={onSelectDay}
    //     locale={customDayInWeekend}
    //   />
    //   {/* <div className="flex justify-end mt-12 mb-2">
    //     <ButtonFooter title={"戻る"} />
    //   </div> */}
    // </LayoutBody>
    <>
      <div className="page-title">
        介護記録・履歴 {tabIndex === "1" ? month : monthStaff}
      </div>
      <div className="page-container">
        <Tabs
          items={items}
          defaultActiveKey={queryObj ? queryObj.tab : "1"}
          onChange={onChange}
        />
      </div>
    </>
  );
};

export default CalendarPage;

export const CalendarCustom = styled(Calendar)`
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
`;
