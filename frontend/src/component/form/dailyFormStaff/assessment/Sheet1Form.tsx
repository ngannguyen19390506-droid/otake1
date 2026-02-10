import React from "react";
import TextForm from "../TextForm";
import { StyleTitle } from "component/StyledComponent";
import TextAreaForm from "../TextAreaForm";
import { ICustomerMapping } from "page/Customer/CustomerDetail/AssessmentSheet/config";

interface TSheet1Form {
  readOnly?: boolean;
  value: Omit<ICustomerMapping, "patientId">;
  onChangeValue: React.ChangeEventHandler<HTMLInputElement>;
}

const Sheet1Form = ({ readOnly, value, onChangeValue }: TSheet1Form) => {
  return (
    <div>
      <div className="w-full md:w-3/5">
        <StyleTitle className="w-full ">■基本情報</StyleTitle>
        <TextForm
          value={value.avgBloodPressure}
          type="text"
          onChangeValue={onChangeValue}
          title="平均血圧"
          name="avgBloodPressure"
          readOnly={readOnly}
        />
        <TextForm
          value={value.normalTemperature}
          type="text"
          onChangeValue={onChangeValue}
          title="平熱"
          name="normalTemperature"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.lifeHistory}
          onChangeValue={onChangeValue}
          title="生活歴"
          name="lifeHistory"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.dailyRythm}
          onChangeValue={onChangeValue}
          title="1日の生活リズム"
          name="dailyRythm"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.dailyLifeChallenge}
          onChangeValue={onChangeValue}
          title="日常生活の課題"
          name="dailyLifeChallenge"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.notes}
          onChangeValue={onChangeValue}
          title="その他注意事項"
          name="notes"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.character}
          onChangeValue={onChangeValue}
          title="性格"
          name="character"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.hobbies}
          onChangeValue={onChangeValue}
          title="趣味・レク"
          name="hobbies"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.familySituation}
          onChangeValue={onChangeValue}
          title="家族状況"
          name="familySituation"
          readOnly={readOnly}
        />
        <TextAreaForm
          value={value.specialNote}
          onChangeValue={onChangeValue}
          title="特記・他サービス利用"
          name="specialNote"
          readOnly={readOnly}
        />
      </div>
    </div>
  );
};

export default Sheet1Form;
