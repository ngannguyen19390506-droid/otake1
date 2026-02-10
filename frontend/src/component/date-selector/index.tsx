import { DatePicker } from "antd";
import { ChevronLeft, ChevronRight } from "assets/icons";
import dayjs from "dayjs";
import { useState } from "react";
import { Styled } from "./styled";
import { DateSelectorProps } from "./types";
import { cn } from "utils/classnames";

const DateSelector = (props: DateSelectorProps) => {
  const [value, setValue] = useState(dayjs());

  const handlePrev = () => {
    setValue(value.subtract(1, "day"));
  };

  const handleNext = () => {
    setValue(value.add(1, "day"));
  };

  return (
    <Styled className={cn("flex gap-3 w-fit", props.className)}>
      <button onClick={handlePrev} className="p-3">
        <ChevronLeft />
      </button>
      <DatePicker
        value={value}
        format={"YYYY/MM/DD"}
        inputReadOnly={true}
        allowClear={false}
        onChange={(date) => {
          if (date) {
            setValue(dayjs(date));
          }
        }}
      />
      <button onClick={handleNext} className="p-3">
        <ChevronRight />
      </button>
    </Styled>
  );
};

export default DateSelector;
