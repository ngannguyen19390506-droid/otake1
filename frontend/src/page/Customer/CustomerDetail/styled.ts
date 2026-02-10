import styled from "@emotion/styled";

const Styles = styled.div`
  .ant-input {
    border-color: black;
  }
  font-size: 14px;
  .ant-tabs-tab-btn {
    font-weight: 600;
    padding: 0 8px;
    :after {
      content: "";
      width: 2px;
      height: 15px;
      top: 15px;
      right: -7px;
      background: #e0e0e0;
      position: absolute;
    }
  }
`;
export default Styles;
