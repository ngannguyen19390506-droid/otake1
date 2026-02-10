import React, { useState } from "react";
import styled from "@emotion/styled";
import moment from "moment";
import { FlexRow } from "component/StyledComponent";
import TableVisitScheduleDay from "component/table/TableVisitScheduleDay";
import { DateButton, WeekButton } from "component/timeBtn";
import {
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { ButtonOutline, ButtonSolid } from "component/button";
import TableTimeSchedule from "component/table/TableTimeSchedule";
import CalendarCustom from "../calendar";
import TableInfoShift from "./TableInfoShift";
import ModalCustom from "../modal";
import SelectCustom from "../input/Select";
import FormRegister from "../form/FormRegisterShift";
import TableStyled from "./styled";

const getMonday = (d: any) => {
  d = new Date(d);
  var day = d.getDay(),
    diff = d.getDate() - day + (day == 0 ? -6 : 1); // adjust when day is sunday
  return new Date(d.setDate(diff));
};
export default function TableManageShift({ data }: any) {
  const [tabIndex, setTabIndex] = useState(0);
  const [tabName, setTabName] = useState("月別");
  const [date, setDate]: any = useState(new Date());
  const [week, setWeek]: any = useState(getMonday(new Date()));
  const [openRegisterShift, setOpenRegisterShift] = useState(false);

  const getPreviousDay = () => {
    const newDate = moment(date).subtract(1, "days").format();

    setDate(new Date(newDate));
  };
  const getNextDay = () => {
    const newDate = moment(date).add(1, "days").format();

    setDate(new Date(newDate));
  };

  const getPreviousWeek = () => {
    const newDate = moment(week).subtract(6, "days").format();
    setWeek(new Date(newDate));
  };
  const getNextWeek = () => {
    const newDate = moment(week).add(6, "days").format();

    setWeek(new Date(newDate));
  };
  const onChangeTab = (evt: any) => {
    setTabIndex(evt);
    if (evt === 0) {
      setTabName("月別");
    }
    if (evt === 1) {
      setTabName("週別");
    }
    if (evt === 2) {
      setTabName("日別");
    }
  };

  const renderTimeButton = () => {
    switch (tabIndex) {
      case 0:
        // setTabName('月別')
        return (
          <ButtonSolid
            className="!h-[35px] !px-[34px] !absolute !right-0"
            onClick={() => setOpenRegisterShift(true)}
          >
            スケジュール登録
          </ButtonSolid>
        );
      case 1:
        // setTabName('週別')
        return (
          <div className="flex">
            <WeekButton
              getPreviousWeek={getPreviousWeek}
              getNextWeek={getNextWeek}
              week={week}
            />{" "}
            <ButtonSolid className="!h-[35px] !px-[34px] !absolute !right-0">
              スケジュール登録
            </ButtonSolid>
          </div>
        );
      case 2:
        // setTabName('日別')
        return (
          <div className="flex">
            <DateButton
              getPreviousDay={getPreviousDay}
              getNextDay={getNextDay}
              date={date}
            />
            <ButtonSolid className="!h-[35px] !px-[34px] !absolute !right-0">
              シフト登録
            </ButtonSolid>
          </div>
        );
      default:
        break;
    }
  };
  const tableHeads = ["介護スタッフ", "シフト合計時間"];
  const dataTable = [
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
    {
      name: "山田太郎",
      time: "30時間30分",
    },
  ];

  return (
    <TableStyled>
      <Tabs
        tabIndex={tabIndex}
        variant="soft-rounded"
        colorScheme="brand"
        onChange={onChangeTab}
      >
        <FlexRow className="justify-between pt-[3px]">
          <div className="flex">
            <TabList
              border="1px solid black"
              width="96px"
              height="30px"
              mt="5px"
              overflow="hidden"
              fontSize="12px"
              ml="10px"
              borderRadius="5px"
            >
              <StyleTab _selected={{ color: "white", bg: "brand.500" }}>
                月
              </StyleTab>
              <Tab
                padding="0px"
                fontSize="12px"
                borderRadius={0}
                _selected={{ color: "white", bg: "brand.500" }}
              >
                {" "}
                <Text p="5px 10px" borderX="0px">
                  週
                </Text>
              </Tab>
              <StyleTab _selected={{ color: "white", bg: "brand.500" }}>
                日
              </StyleTab>
            </TabList>
            {renderTimeButton()}
          </div>
        </FlexRow>
        <ModalCustom
          title="スケジュール登録"
          footer={null}
          open={openRegisterShift}
          onCancel={() => setOpenRegisterShift(false)}
        >
          <FormRegister />
        </ModalCustom>
        <TabPanels>
          <TabPanel>
            <CalendarCustom />
            <p className="text-[#000000] text-[16px] leading-[18px] font-sans mt-[82px] mb-[10px]">
              労働時間
            </p>
            <div className="flex gap-x-[30px]">
              <TableInfoShift dataHeadTd={tableHeads} dataTable={dataTable} />
              <TableInfoShift dataHeadTd={tableHeads} dataTable={dataTable} />
              <TableInfoShift dataHeadTd={tableHeads} dataTable={[]} />
            </div>
            <div className="flex justify-end gap-x-[8px] mt-[36px] mb-[39px]">
              <ButtonOutline className="!text-[14px] !leading-[24px] !px-[15px] !max-h-[35px]">
                キャンセル
              </ButtonOutline>
              <ButtonSolid className="!text-[14px] !leading-[24px] !px-[34px] !max-h-[35px]">
                下書き保存
              </ButtonSolid>
            </div>
            <div className="flex justify-end mb-[36px]">
              <ButtonSolid className="!text-[14px] !leading-[24px] !px-[34px] !max-h-[35px]">
                下書き保存
              </ButtonSolid>
            </div>
            <div className="flex justify-end">
              <ButtonSolid className="!text-[14px] !leading-[24px] !px-[34px] !max-h-[35px]">
                下書き保存
              </ButtonSolid>
            </div>
          </TabPanel>
          <TabPanel>
            <TableVisitScheduleDay
              data={data}
              classNameTable1="tableCustom1"
              classNameTable2="tableCustom2"
              classNameBox1="!bg-[#ffffff] !border-y-0"
              classNameBox2="!bg-[#F5F4F2]"
              weekStart={week}
              weekEnd={
                new Date(moment(week).add(6, "days").format("yyyy/MM/DD"))
              }
            />
            <div className="flex justify-end gap-x-[8px] mt-[42px] pb-[50px]">
              <ButtonOutline className="!text-[14px] leading-[24px] !px-[16px] !max-h-[35px]">
                キャンセル
              </ButtonOutline>
              <ButtonSolid className="!text-[14px] leading-[24px] !px-[34px] !max-h-[35px]">
                下書き保存
              </ButtonSolid>
            </div>
          </TabPanel>
          <TabPanel>
            <TableTimeSchedule
              classNameBoxEmpty="!h-[45px]"
              classNameShift="!bg-[#1AD633]"
              classNameBoxTitle="boxTitleCustom"
              classNameContainer="!w-[50vw]"
              classNameTable1="!max-w-[600px] table1ByDay"
              classNameTable2="!max-w-[600px]"
              classNameTd="!min-w-[70px]"
            />
            <div className="flex justify-end gap-x-[8px] mt-[42px] pb-[50px]">
              <ButtonOutline className="!text-[14px] leading-[24px] !px-[16px] !max-h-[35px]">
                キャンセル
              </ButtonOutline>
              <ButtonSolid className="!text-[14px] leading-[24px] !px-[34px] !max-h-[35px]">
                下書き保存
              </ButtonSolid>
            </div>
          </TabPanel>
        </TabPanels>
      </Tabs>
    </TableStyled>
  );
}

const StyleTab = styled(Tab)({
  fontSize: "12px",
  borderRadius: "0px",
  padding: "5px 10px",
});
