import { Button, Col, Form, Input, Row, Select, Tag } from "antd";
import TextArea from "antd/es/input/TextArea";
import { ButtonOutline, ButtonSolid } from "component/button";
import { useCallback, useEffect, useState } from "react";
import { DetailModal } from "./PostList";
import MESSAGES from "constant/messages";
import apiFactory from "api";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import ROUTES from "constant/routes";

const CommentDetail = ({
  setPart,
  postId,
  setReplyTo,
  setDetailType,
  setTitleNotice,
  setIsImportant,
}: any) => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [patientList, setPatientList] = useState<any>([]);
  const [read, setRead] = useState([]);
  const [unread, setUnread] = useState([]);
  const [comment, setComment] = useState<{
    id: string;
    contributor: string;
    title: string;
    patients: [];
    content: string;
  }>({
    id: "",
    contributor: "",
    title: "",
    patients: [],
    content: "",
  });

  const [data, setData] = useState<{
    user?: string;
    time?: string;
    read?: [];
    content?: string;
    title?: string;
  }>({});

  const showModal = async (id: any) => {
    setIsModalOpen(true);
    const result = await apiFactory.hsNoticeStaffApi.getPostDetail(id);
    setRead(result.notification_view_logs);
    setIsModalOpen(true);
    setUnread(result.unread_list);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const fetchData = async () => {
    const result = await apiFactory.hsNoticeStaffApi.getPostDetail(postId);

    if (result) {
      setTitleNotice(result?.title);
      setIsImportant(result?.is_important);
      setData({
        user: result?.poster,
        time: result?.created_at,
        read: result?.read_list,
        content: result?.content,
        title: result?.title,
      });
    }
  };

  const fetchPatientList = async () => {
    const data = await apiFactory.patientAdminApi.getList({});
    if (data) {
      setPatientList(
        data.patients.map((e: any) => ({
          label: e.family_name,
          value: e.id,
        }))
      );
    }
  };

  const PatientSelection = useCallback(
    ({ value, onChange }: any) => {
      const removeItem = (e: any) => {
        const index = value.findIndex((f: any) => f.value === e);
        value.splice(index, 1);
        const clonePatientList = patientList.map((f: any) => {
          if (f.value === e) {
            f.disabled = false;
          }
          return f;
        });
        setPatientList(clonePatientList);
      };

      return (
        <>
          <Select
            options={patientList}
            onChange={(e: any) => {
              const patient = patientList.find((f: any) => f.value === e);
              value.push(patient);
              const clonePatientList = patientList.map((f: any) => {
                if (f.value === e) {
                  f.disabled = true;
                }
                return f;
              });
              setPatientList(clonePatientList);
              onChange([...value]);
            }}
          />
          <div className="patient-list">
            {value?.map((e: any) => {
              return (
                <Tag
                  color={"green"}
                  closable={true}
                  onClose={() => removeItem(e.value)}
                  style={{ marginRight: 3 }}
                >
                  {e.label}
                </Tag>
              );
            })}
          </div>
        </>
      );
    },
    [patientList]
  );

  const onFinish = async (values: any) => {
    const body = {
      id: values.id,
      reply_to: postId,
      title: values?.title.trim(),
      mentions: values?.patients?.map((e: any) => e.value),
      is_important: values?.important,
      content: values?.content,
      delete: values?.delete,
    };

    try {
      const data = await apiFactory.hsNoticeStaffApi.createPost(body);
      if (data) {
        toast.success(data.success);
        setPart("PostList");
      }
    } catch (error: any) {
      if (typeof error?.message === "string") {
        toast.error(error?.message);
        return;
      }
      let stringError = "";
      Object.entries(error?.message?.errors).map((e: any) => {
        stringError += `${e[0]}: ${e[1]} `;
      });
      toast.error(stringError);
    }
  };

  useEffect(() => {
    form.setFieldValue("contributor", Cookies.get("user_name"));
    form.setFieldValue("title", `Re: ${data?.title}`);
    fetchData();
    fetchPatientList();
  }, [data?.title]);

  return (
    <div className="communication">
      <div className="text-end mt-[19px] mb-[21px] ">
        <ButtonSolid
          className="w-[137px]"
          onClick={() => {
            // setReplyTo(postId)
            setDetailType("edit");
            setPart("PostDetail");
          }}
        >
          修正
        </ButtonSolid>
      </div>
      <div>
        <div className="mb-[10px]" onClick={() => showModal(postId)}>
          <b>
            <span className="text-[22px]">■</span>管理人 {data.user}様{" "}
            {data.time}
          </b>{" "}
          既読 {data?.read?.length}＞
        </div>
        <TextArea
          value={data.content}
          rows={5}
          style={{ height: 120 }}
          disabled
        />
      </div>
      <div className="mt-[50px]">
        <span className="text-[22px]">■</span>スレッドに返信
      </div>
      <div className="pt-[7px] post-detail">
        <Form onFinish={onFinish} form={form} initialValues={comment}>
          <Row>
            <Col span={11}>
              <Form.Item label="投稿者" name="contributor">
                <Input
                  readOnly
                  className="bg-[#F5F5F5] cursor-no-drop !border-[#d9d9d9]"
                  style={{ color: "rgba(0, 0, 0, 0.25)" }}
                />
              </Form.Item>

              <Form.Item
                label="タイトル"
                name="title"
                rules={[{ required: true, message: MESSAGES.requireField }]}
              >
                <Input />
              </Form.Item>
              <Form.Item label="該当お客様" name="patients">
                <PatientSelection />
              </Form.Item>

              <Form.Item
                label="内容"
                name="content"
                className="w-[200%]"
                rules={[{ required: true, message: MESSAGES.requireField }]}
              >
                <TextArea />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={13} />
            <Col span={11}>
              <div className="flex items-center justify-between">
                <div className="flex items-center text-[12px] leading-[20px] gap-x-[6px]"></div>
                <div className="flex gap-x-[8px]">
                  <ButtonOutline
                    className="!h-[35px] !px-[16px] !text-[14px] !leading-[24px]"
                    onClick={() => {
                      navigate(`/${ROUTES.HOME_SYSTEM_STAFF}/${ROUTES.NOTICE}`);
                    }}
                  >
                    キャンセル
                  </ButtonOutline>
                  <Button className="save-button" htmlType="submit">
                    保存
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Form>
      </div>
      {DetailModal({ isModalOpen, handleOk, handleCancel, read, unread })}
    </div>
  );
};

export { CommentDetail };
