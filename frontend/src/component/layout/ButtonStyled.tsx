import { Button } from "antd";
import styled from "@emotion/styled";

const StyledButton = styled(Button)`
  color: var(--primary-color) !important;
  border-color: unset !important;
  height: 35px;
  min-width: 100px;
  font-family: var(--primary-font-family);
`;

const ButtonFooter = ({ title }: any) => {
  return (
    <StyledButton style={{fontSize:'14px'}} >{title}</StyledButton>
  )
};
export default ButtonFooter;
