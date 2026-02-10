import DateSelector from "component/date-selector";
import React from "react";

const DailySchedule = () => {
  const startHour = 6;
  const endHour = 23;

  return (
    <div className="p-5 bg-white">
      <DateSelector className="w-full justify-center" />

      <div className="grid grid-cols-1 gap-4 mt-5">
        {Array.from({
          length: (endHour - startHour) * 2 + 1,
        }).map((_, index) => {
          const hour = Math.floor(index / 2) + 6;
          const minute = index % 2 === 0 ? "00" : "30";
          const formattedTime =
            hour >= 12 && hour < 24
              ? `${hour === 12 ? 12 : hour - 12}:${minute} PM`
              : `${hour === 24 ? 0 : hour}:${minute} AM`;

          return (
            <div key={index} className="flex flex-col">
              <div className="p-[10px] border rounded-lg w-fit text-sm font-semibold min-w-[81px] text-center">
                {formattedTime}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailySchedule;
