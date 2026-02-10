import styled from "@emotion/styled";
import { Form } from "antd";

const StyledFormItem = styled(Form.Item)`
  margin-bottom: 0;

  & + & {
    margin-top: 10px;
  }

  .ant-form-item-control-input {
    min-height: fit-content;
  }
`;

export default StyledFormItem;
