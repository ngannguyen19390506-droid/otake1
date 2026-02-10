import { Button, Checkbox, Form } from "antd";
import apiFactory from "api";
import PageHeaderTitle from "component/PageHeaderTitle";
import { useEffect, useState } from "react";
import { Routine } from "./_type";
import StyledFormItem from "./styled";

const StaffRoutine = () => {
  //--- State
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [isEdited, setIsEdited] = useState(false);

  //--- Get routines
  const getRoutines = async () => {
    const _data = await apiFactory.staffRoutineApi.getRoutines();

    if (_data) {
      setRoutines(_data.routines);
    }
  };

  //--- Update routines
  const handleUpdateRoutines = async (values: { [key: string]: boolean }) => {
    const _updateData = routines.map((routine) => ({
      ...routine,
      checked: values[routine.value],
    }));

    apiFactory.staffRoutineApi.updateRoutines(_updateData).then((res) => {
      if (!res.error) {
        setIsEdited(false);
      }
    });
  };

  useEffect(() => {
    getRoutines();
  }, []);

  return (
    <>
      <PageHeaderTitle
        title="ルーティン"
        className="hidden py-4 px-6 mt-0 bg-white font-bold lg:block"
      />

      <section className="flex-1 lg:py-5 lg:px-6">
        <div className="py-5 px-6 lg:bg-white lg:pb-40">
          <h1 className="text-base font-medium mb-2">
            ルーティンを設定ください
          </h1>

          <Form
            onChange={() => setIsEdited(true)}
            name="routine"
            onFinish={handleUpdateRoutines}
          >
            {routines.map((routine) => (
              <StyledFormItem
                key={routine.value}
                name={routine.value}
                valuePropName="checked"
                initialValue={routine.checked}
              >
                <Checkbox>{routine.text}</Checkbox>
              </StyledFormItem>
            ))}

            <p className="mt-2 text-light text-xs">
              出勤したい曜日を選択してください。
            </p>

            <div className="md:max-w-[234px]">
              <Button
                htmlType="submit"
                disabled={!isEdited}
                block
                className="mt-8 bg-primary text-white rounded-none"
              >
                保存
              </Button>
            </div>
          </Form>
        </div>
      </section>
    </>
  );
};

export default StaffRoutine;
