import { Modal, Tag } from "antd";
import useContact from "hook/useContact";
import moment from "moment";
import { useState } from "react";

type DataType = {
  [key: number]: {
    patient_id: number;
    patient_name: string;
    status: "not_assign" | "unsigned" | "assigned";
  };
};

const TAG_COLOR = {
  not_assign: {
    color: "#F64747",
    bg: "rgba(247, 71, 71, 0.12)",
  },
  unsigned: {
    bg: "rgba(115, 103, 240, 0.12)",
    color: "#7367F0",
  },
  assigned: {
    bg: "rgba(40, 199, 111, 0.12)",
    color: "#28C76F",
  },
};

const EventContent = ({
  data,
  eventInfo,
}: {
  data: DataType;
  eventInfo: any;
}) => {
  const [isOpenMore, setIsOpenMore] = useState(false);
  const { onContact } = useContact();

  const handleRedirectContactPage = (info: { title: string; id: number }) => {
    onContact(null, info);
  };

  return (
    <>
      <div className="flex flex-col gap-1">
        {Object.keys(data)
          .slice(0, 2)
          .map((key) => {
            const item = data[Number(key)];
            const tagStyle = TAG_COLOR[item.status];
            if (!tagStyle) {
              console.error(`Unknown status: ${item.status}`);
              return null;
            }
            return (
              <Tag
                onClick={() =>
                  handleRedirectContactPage({
                    title: item.patient_name,
                    id: item.patient_id,
                  })
                }
                bordered={false}
                className="hover:cursor-pointer"
                key={item.patient_id}
                color={tagStyle.bg}
                style={{ color: tagStyle.color }}
              >
                {item.patient_name}
              </Tag>
            );
          })}
      </div>
      {Object.keys(data).length > 2 && (
        <span
          onClick={() => setIsOpenMore(true)}
          className="text-[#6E6B7B] text-xs transition-all hover:underline hover:cursor-pointer"
        >
          +{Object.keys(data).slice(2).length} more
        </span>
      )}

      <Modal
        open={isOpenMore}
        title={moment(eventInfo.event.title).format("YYYY.MM.DD")}
        footer={null}
        style={{ width: 520 }}
        onCancel={() => setIsOpenMore(false)}
        centered
      >
        <div className="flex flex-col gap-1 max-h-[272px] overflow-y-auto">
          {Object.keys(data).map((key) => {
            const item = data[Number(key)];
            const tagStyle = TAG_COLOR[item.status];
            if (!tagStyle) {
              console.error(`Unknown status: ${item.status}`);
              return null;
            }
            return (
              <Tag
                bordered={false}
                key={item.patient_id}
                color={tagStyle.bg}
                style={{ color: tagStyle.color }}
                className="px-8 py-3 font-bold text-base hover:cursor-pointer"
                onClick={() =>
                  handleRedirectContactPage({
                    title: item.patient_name,
                    id: item.patient_id,
                  })
                }
              >
                {item.patient_name}
              </Tag>
            );
          })}
        </div>
      </Modal>
    </>
  );
};

export default EventContent;
