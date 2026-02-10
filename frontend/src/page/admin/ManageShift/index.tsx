import AdminLayout from "layouts/AdminLayout";
import TableManageShift from "component/admin/table/TableManageShift";
import "./style.scss";
import { Tabs } from "antd";

const data1 = [
  {
    sun: {
      name: "お客様名1",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    mon: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    tues: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    wed: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    thus: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    fri: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    sar: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    mon: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    tues: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    wed: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    thus: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    fri: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    sar: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    mon: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    tues: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    wed: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    thus: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    fri: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    sar: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    mon: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    tues: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    wed: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    thus: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    fri: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    sar: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
  },
];
const data2 = [
  {
    sun: {
      name: "お客様名2",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    mon: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    tues: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    wed: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    thus: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    fri: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
    sar: {
      name: "お客様名",
      time: "04:00〜04:30",
      type: "排泄介助・体位交換",
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    mon: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    tues: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    wed: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    thus: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    fri: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
    sar: {
      name: "お客様名",
      time: "07:30〜08:00",
      type: "口腔ケア・排泄介助",
      isFull: true,
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    mon: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    tues: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    wed: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    thus: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    fri: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
    sar: {
      name: "お客様名",
      time: "10:00〜10:30",
      type: "口腔ケア・排泄介助",
    },
  },
  {
    sun: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    mon: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    tues: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    wed: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    thus: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    fri: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
    sar: {
      name: "お客様名",
      time: "11:00〜11:30",
      type: "口腔ケア・排泄介助",
      isHalf: true,
    },
  },
];

export default function StaffList() {
  const items = [
    {
      key: "1",
      label: "お客様",
      children: <TableManageShift data={data1} />,
    },
    {
      key: "2",
      label: "介護スタッフ",
      children: <TableManageShift data={data2} />,
    },
    {
      key: "3",
      label: "休日・出勤申請",
      children: `Content of Tab Pane 3`,
    },
  ];
  return (
    <div>
      <div className="page-title">シフト管理</div>
      <div className="page-container">
        <Tabs items={items} />
      </div>
    </div>
  );
}
