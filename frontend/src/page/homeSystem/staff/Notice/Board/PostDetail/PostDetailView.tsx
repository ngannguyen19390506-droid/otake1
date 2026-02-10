/* eslint-disable react-hooks/exhaustive-deps */
import { Button, Checkbox, Col, Form, Input, Row, Select, Tag } from "antd";
import TextArea from "antd/es/input/TextArea";
import apiFactory from "api";
import { ButtonOutline } from "component/button";
import MESSAGES from "constant/messages";
import ROUTES from "constant/routes";
import Cookies from "js-cookie";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { RootState } from "store";

const PostDetailView = ({ setPart, replyTo, postId }: any) => {
  const { id } = useParams();
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const { detailType } = useSelector((state: RootState) => state.hsStaffNotice);
  const [patientList, setPatientList] = useState<any>([]);
  const [data, setData] = useState<{
    id: string;
    contributor: string;
    replyTo?: number | null;
    title: string;
    patients: [];
    important: boolean;
    content: string;
    delete: boolean;
  }>({
    id: "",
    contributor: "",
    replyTo: null,
    title: "",
    patients: [],
    important: false,
    content: "",
    delete: false,
  });

  const fetchPatientList = async () => {
    const data = await apiFactory.hsPatientAdminApi.getList({});
    if (data) {
      setPatientList(
        data.patients.map((e: any) => ({
          label: e.first_name + " " + e.last_name,
          value: e.id,
        }))
      );
    }
  };

  const fetchData = async () => {
    const result = await apiFactory.hsNoticeStaffApi.getPostDetail(Number(id));
    if (result) {
      form.setFieldsValue({
        id: Number(id),
        // contributor: result?.id,
        replyTo: replyTo,
        title: result?.title,
        patients: result?.mention_notifications?.map((e: any) => ({
          label: e?.name,
          value: e?.m_id,
        })),
        important: result?.is_important,
        content: result?.content,
        delete: result?.is_deleted,
      });
      const preparePatient = result?.mention_notifications?.map(
        (e: any) => e?.m_id
      );
      setData({
        id: result?.id,
        contributor: result?.id,
        replyTo: result?.reply_to,
        title: result?.title,
        patients: result?.mention_notifications?.map((e: any) => ({
          label: e?.name,
          value: e?.m_id,
        })),
        important: result?.is_important,
        content: result?.content,
        delete: result?.is_delelted,
      });

      const patients = await apiFactory.hsPatientAdminApi.getList({
        per: 999999,
      });
      if (patients) {
        setPatientList(
          patients.patients.map((e: any) => {
            if (preparePatient.includes(e?.id)) {
              return {
                label: `${e?.last_name} ${e?.first_name}`,
                value: e?.id,
                disabled: true,
              };
            }
            return {
              label: `${e?.last_name} ${e?.first_name}`,
              value: e?.id,
            };
          })
        );
      }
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
            placeholder="選択してください"
          />

          <div className="patient-list">
            {value?.map((e: any) => {
              return (
                <Tag
                  className="cursor-pointer"
                  aria-disabled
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
    [patientList, data]
  );

  const onFinish = async (values: any) => {
    const body = {
      id: values.id,
      reply_to: replyTo,
      title: values?.title.trim(),
      mentions: values?.patients?.map((e: any) => e.value),
      is_important: values?.important,
      content: values?.content,
      is_deleted: values?.delete,
    };

    try {
      body.id = Number(id);
      const data = await apiFactory.hsNoticeStaffApi.updatePost(body);
      if (data) {
        toast.success("更新に成功しました");
        navigate(
          `/${ROUTES.HOME_SYSTEM_STAFF}/${ROUTES.COMMENT_DETAIL.replace(
            ":id",
            id || ""
          )}`
        );
      }
      // }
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
    if (detailType === "add") {
      fetchPatientList();
    }
    // if (detailType === "edit") {
    fetchData();
    // }
  }, [replyTo, id]);

  return (
    <>
      <div className="page-title-detail">
        {data?.important && <span className="important px-1 mr-3">重要</span>}
        {data?.title}
      </div>
      <div className="page-container">
        <div className="pt-[7px] post-detail">
          <Form onFinish={onFinish} form={form} initialValues={data}>
            <Row>
              <Col span={11}>
                <Form.Item label="投稿者" name="contributor">
                  <Input disabled />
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
                {!data?.replyTo && (
                  <Form.Item
                    label="重要"
                    name="important"
                    valuePropName="checked"
                  >
                    <Checkbox className="custom-checkbox">重要</Checkbox>
                  </Form.Item>
                )}
                <Form.Item
                  label="内容"
                  name="content"
                  className="w-[200%]"
                  rules={[{ required: true, message: MESSAGES.requireField }]}
                >
                  <TextArea />
                </Form.Item>
                {detailType === "edit" && (
                  <Form.Item
                    label="投稿を削除"
                    name="delete"
                    valuePropName="checked"
                  >
                    <Checkbox className="custom-checkbox">削除</Checkbox>
                  </Form.Item>
                )}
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
                        if (detailType === "add") {
                          navigate(
                            `/${ROUTES.HOME_SYSTEM_STAFF}/${ROUTES.NOTICE}`
                          );
                          return;
                        }
                        navigate(
                          `/${
                            ROUTES.HOME_SYSTEM_STAFF
                          }/${ROUTES.COMMENT_DETAIL.replace(":id", id || "")}`
                        );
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
      </div>
    </>
  );
};
export { PostDetailView };
