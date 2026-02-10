import styled from "@emotion/styled";

const Styles = styled.div`
  th::before,
  td::before {
    content: none !important;
  }
  th.col-hour {
    min-width: 70px;
    padding-left: 0 !important;
    margin-left: -10px !important;
  }
  td.col-hour {
    min-width: 70px;
    padding: 0 !important;
    // border: 1px solid #E2E8F0;
  }
  th:not(.col-hour) {
    z-index: 1;
  }
  th.col-action,
  td.col-action {
    padding: 0 !important;
    white-space: nowrap;
  }
`;
export default Styles;
