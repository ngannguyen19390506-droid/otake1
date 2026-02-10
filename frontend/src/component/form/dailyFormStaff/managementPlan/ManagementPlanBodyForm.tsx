import { Text } from "@chakra-ui/react";
import {
  FlexRow,
  StyleDatePicker,
  StyleGrid,
  StyleGridItem,
  StyleTitle,
} from "component/StyledComponent";
import TextAreaForm from "../TextAreaForm";
import locale from "antd/es/date-picker/locale/ja_JP";
import TextForm from "../TextForm";
import { FORMAT } from "utils";

const ManagementPlanBodyForm = ({
  defaultValue,
  onChangeValue,
  onChangeLongTermStart,
  onChangeLongTermEnd,
  onChangeShortTermEnd,
  onChangeShortTermStart,
}: any) => {
  return (
    <div className="text-left">
      <StyleTitle>■介護</StyleTitle>
      <TextAreaForm
        value={defaultValue.aidPolicy}
        onChangeValue={onChangeValue}
        title="総合的な援助の方針"
        name="aidPolicy"
      />
      <TextAreaForm
        value={defaultValue.personIntention}
        onChangeValue={onChangeValue}
        title="本人及び家族の意向"
        name="personIntention"
      />
      <TextAreaForm
        value={defaultValue.aidPurpose}
        onChangeValue={onChangeValue}
        title="援助、目的"
        name="aidPurpose"
      />
      <Text fontSize="14px" pl="10px">
        ◯長期目標
      </Text>
      <StyleGrid templateColumns="repeat(5, 1fr)" gap={6}>
        <StyleGridItem colSpan={1}>
          <Text
            fontSize="12px"
            mt="12px"
            style={{ whiteSpace: "nowrap", textAlign: "left" }}
          >
            期間
          </Text>
        </StyleGridItem>
        <StyleGridItem colSpan={4}>
          <FlexRow>
            <StyleDatePicker
              onChange={onChangeLongTermStart}
              style={{ width: "380px", height: "40px" }}
              format={FORMAT}
              locale={locale}
            />
            <Text mx="9px" mt="3px" fontSize="xl" fontWeight="bold">
              ~
            </Text>
            <StyleDatePicker
              onChange={onChangeLongTermEnd}
              style={{ width: "380px", height: "40px" }}
              format={FORMAT}
              locale={locale}
            />
          </FlexRow>
        </StyleGridItem>
      </StyleGrid>
      <TextForm
        width="380px"
        value={defaultValue.longTerm1}
        onChangeValue={onChangeValue}
        title="長期目標1"
        name="longTerm1"
      />
      <TextForm
        width="380px"
        value={defaultValue.longTerm2}
        onChangeValue={onChangeValue}
        title="長期目標2"
        name="longTerm2"
      />
      <TextForm
        width="380px"
        value={defaultValue.longTerm3}
        onChangeValue={onChangeValue}
        title="長期目標3"
        name="longTerm3"
      />
      <TextForm
        width="380px"
        value={defaultValue.longTerm4}
        onChangeValue={onChangeValue}
        title="長期目標4"
        name="longTerm4"
      />
      <Text fontSize="14px" pl="10px">
        ◯短期目標
      </Text>
      <StyleGrid templateColumns="repeat(5, 1fr)" gap={6}>
        <StyleGridItem colSpan={1}>
          <Text
            fontSize="12px"
            mt="12px"
            style={{ whiteSpace: "nowrap", textAlign: "left" }}
          >
            期間
          </Text>
        </StyleGridItem>
        <StyleGridItem colSpan={4}>
          <FlexRow>
            <StyleDatePicker
              onChange={onChangeShortTermStart}
              style={{ width: "380px", height: "40px" }}
              format={FORMAT}
              locale={locale}
            />
            <Text mx="9px" mt="3px" fontSize="xl" fontWeight="bold">
              ~
            </Text>
            <StyleDatePicker
              onChange={onChangeShortTermEnd}
              style={{ width: "380px", height: "40px" }}
              format={FORMAT}
              locale={locale}
            />
          </FlexRow>
        </StyleGridItem>
      </StyleGrid>
      <TextForm
        width="380px"
        value={defaultValue.shortTerm1}
        onChangeValue={onChangeValue}
        title="短期目標1"
        name="shortTerm1"
      />
      <TextForm
        width="380px"
        value={defaultValue.shortTerm2}
        onChangeValue={onChangeValue}
        title="短期目標2"
        name="shortTerm2"
      />
      <TextForm
        width="380px"
        value={defaultValue.shortTerm3}
        onChangeValue={onChangeValue}
        title="短期目標3"
        name="shortTerm3"
      />
      <TextForm
        width="380px"
        value={defaultValue.shortTerm4}
        onChangeValue={onChangeValue}
        title="短期目標4"
        name="shortTerm4"
      />
      <Text fontSize="14px" pl="10px">
        ◯予定表
      </Text>
    </div>
  );
};

export default ManagementPlanBodyForm;
