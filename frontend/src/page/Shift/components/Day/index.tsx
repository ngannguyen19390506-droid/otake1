import { TabPanel } from "@chakra-ui/react";
import React from "react";
import { ButtonOutline, ButtonSolid } from "component/button";
import TimeSchedule from "../DaySchedule";
import "./styles.scss"

const Day = () => {
  return (
    <TabPanel className="day-panel">
      <TimeSchedule />
      <div className="flex justify-end gap-x-[8px] mt-[42px] pb-[50px]">
        <ButtonOutline className="!text-[14px] leading-[24px] !px-[16px] !max-h-[35px]">
          キャンセル
        </ButtonOutline>
        <ButtonSolid className="!text-[14px] leading-[24px] !px-[34px] !max-h-[35px]">
          下書き保存
        </ButtonSolid>
      </div>
    </TabPanel>
  );
};

export default Day;
