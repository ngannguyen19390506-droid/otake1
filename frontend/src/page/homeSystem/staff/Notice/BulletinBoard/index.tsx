import { Button, TabsProps } from "antd";
import Tabs from "component/Tabs";

const bulletinBoardTabs: TabsProps["items"] = [
  {
    key: "1",
    label: "重要事項",
    children: "Content of Tab 1",
  },
  {
    key: "2",
    label: "申し送り事項",
    children: "Content of Tab Pane 2",
  },
];

const BulletinBoard = () => {
  return (
    <section className="bg-white py-5 px-4 relative">
      <Tabs items={bulletinBoardTabs} tabsType="button-rounded" />
      <Button className="absolute top-5 right-4 py-4 px-8 h-[52px] bg-[--primary-color]">
        親スレッド投稿
      </Button>
    </section>
  );
};

export default BulletinBoard;
