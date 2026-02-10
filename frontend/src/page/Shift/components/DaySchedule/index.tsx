// page 25 https://xd.adobe.com/view/ef189247-c8fd-4c31-b643-d4151912ea88-ba4b/screen/9d024202-68aa-4953-b404-8de881ebfb80/specs/
// import "./styles.scss";
import { Popover, Table } from "antd";
import Column from "antd/es/table/Column";
import Styles from "./styled";
import dayjs, { Dayjs } from "dayjs";
import {
  DndContext,
  DragOverlay,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { useMemo, useState } from "react";

const isHourInRange = (hour: Dayjs, startTime: string, endTime: string) => {
  const startHour = dayjs(startTime, "HH:mm");
  const endHour = dayjs(endTime, "HH:mm");
  if (startHour.isBefore(endHour))
    return !hour.isBefore(startHour) && hour.isBefore(endHour);
  else return !hour.isBefore(startHour) || hour.isBefore(endHour);
};

const fakeData = [
  {
    staffName: "◯◯◯◯◯",
    start_time: "7:30",
    end_time: "16:00",
    action: [
      {
        name: "口腔ケア・排泄介助",
        staff: "加藤太",
        timeStart: "8:30",
      },
      {
        name: "入浴",
        staff: "井上孝代",
        timeStart: "12:30",
      },
    ],
  },
  {
    staffName: "△△△△△",
    start_time: "23:30",
    end_time: "10:00",
    action: [
      {
        name: "口腔ケア・排泄介助",
        staff: "加藤太aaa",
        timeStart: "23:00",
      },
      {
        name: "入浴",
        staff: "1234567",
        timeStart: "23:30",
      },
    ],
  },
];

interface ITableProps {}

const TimeSchedule = ({}: ITableProps) => {
  const [fakeDayShiftData, setFakeDayShiftData] = useState([...fakeData]);
  const [draggedData, setDraggedData] = useState<IServiceProp>();
  return (
    <Styles>
      <DndContext
        onDragStart={(e) =>
          setDraggedData(e.active.data.current as IServiceProp)
        }
        onDragEnd={(e) => {
          console.log(e);
        }}
      >
        <Table
          scroll={{ x: true }}
          dataSource={fakeDayShiftData}
          pagination={false}
        >
          <Column
            align="center"
            className="border-solid border-2"
            fixed="left"
            width={106}
            title="介護スタッフ"
            dataIndex="staffName"
            render={(value) => value}
          />
          <Column
            className="col-action"
            title=" "
            fixed="left"
            width={106}
            render={(value, record: any, index) => (
              <div>
                <div
                  style={{
                    borderTop: "1px solid #e2e8f0",
                    borderBottom: "1px solid #e2e8f0",
                    height: 30,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 16,
                  }}
                >
                  労働時間: {record.start_time} ~ {record.end_time}
                </div>
                {record.action.map((action: any, idx: number) => (
                  <div
                    key={idx}
                    className="h-[75px] flex items-center p-[16px]"
                    style={{
                      borderTop: "1px solid #e2e8f0",
                      borderBottom: "1px solid #e2e8f0",
                    }}
                  >
                    {action.name}
                  </div>
                ))}
              </div>
            )}
          />
          {[...Array(24)].map((i, hour) => (
            <Column
              key={hour}
              title={
                <div
                  className="absolute z-1"
                  style={{ marginLeft: hour > 0 ? -5 : 0 }}
                >
                  {hour.toString()}
                </div>
              }
              className="col-hour"
              render={(value, record: any, index) => (
                <div>
                  <div
                    style={{
                      borderTop: "1px solid #e2e8f0",
                      borderBottom: "1px solid #e2e8f0",
                      height: 30,
                      paddingTop: 10,
                    }}
                  >
                    <div className="w-full h-full flex ">
                      <div
                        className="h-full w-[50%]"
                        style={{
                          background: isHourInRange(
                            dayjs(hour.toString(), "HH"),
                            record.start_time,
                            record.end_time
                          )
                            ? "#f6d7c0"
                            : "",
                        }}
                      ></div>
                      <div
                        className="h-full w-[50%]"
                        style={{
                          background: isHourInRange(
                            dayjs(hour.toString(), "HH").add(30, "minute"),
                            record.start_time,
                            record.end_time
                          )
                            ? "#f6d7c0"
                            : "",
                        }}
                      ></div>
                    </div>
                  </div>
                  {record.action.map((action: any, idx: number) => {
                    const hourAsDayjs = dayjs(hour.toString(), "HH");
                    return (
                      <div
                        key={idx}
                        className="h-[75px] flex items-center border"
                      >
                        <ServiceItem
                          staffName={record.staffName}
                          data={action}
                          hour={hourAsDayjs}
                          shiftStartTime={record.start_time}
                          shiftEndTime={record.end_time}
                        />
                        <ServiceItem
                          staffName={record.staffName}
                          data={action}
                          hour={hourAsDayjs.add(30, "m")}
                          shiftStartTime={record.start_time}
                          shiftEndTime={record.end_time}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            />
          ))}
        </Table>
        <DragOverlay>
          {draggedData ? <ServiceItem {...draggedData} /> : null}
        </DragOverlay>
      </DndContext>
    </Styles>
  );
};
export default TimeSchedule;

interface IServiceProp {
  staffName: string;
  hour: Dayjs;
  data: any;
  shiftStartTime: string;
  shiftEndTime: string;
}

const ServiceItem = (props: IServiceProp) => {
  const isServiceActive = dayjs(props.data.timeStart, "HH:mm").isSame(
    props.hour
  );
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id:
      props.hour.format("HH:mm") + " " + props.staffName + "" + props.data.name,
    data: props,
  });
  const { isOver, setNodeRef: setDroppableNodeRef } = useDroppable({
    id:
      props.hour.format("HH:mm") + " " + props.staffName + "" + props.data.name,
    data: props,
  });
  const popupContent = (
    <div>
      <p>{props.data.staff}</p>
      <p>
        {dayjs(props.data.timeStart, "HH:mm").format("HH:mm")}~
        {dayjs(props.data.timeStart, "HH:mm").add(30, "m").format("HH:mm")}
      </p>
      <p>{props.data.name}</p>
      <p>担当: {props.staffName}</p>
    </div>
  );
  const content = useMemo(
    () => (
      <Popover content={popupContent}>
        <div
          ref={setNodeRef}
          {...listeners}
          {...attributes}
          hidden={!isServiceActive}
          className="h-full w-full flex items-center py-2 cursor-pointer"
          style={{
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            overflow: "hidden",
            textOrientation: "upright",
            writingMode: "vertical-lr",
            background: isServiceActive ? "#1ad633" : "",
            visibility: isDragging ? "hidden" : "inherit",
            border: "1px solid red",
          }}
        >
          {props.data.staff}
        </div>
      </Popover>
    ),
    [isDragging, isServiceActive, props]
  );
  return (
    <div
      ref={setDroppableNodeRef}
      className="h-[73px] w-[35px]"
      style={{
        boxSizing: "content-box",
        background: isHourInRange(
          props.hour,
          props.shiftStartTime,
          props.shiftEndTime
        )
          ? "#f6d7c0"
          : "#bfdff7",
        opacity: isOver ? 0.5 : "",
      }}
    >
      {content}
    </div>
  );
};
