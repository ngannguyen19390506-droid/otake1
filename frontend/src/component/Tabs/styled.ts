import styled from "@emotion/styled";
import { Tabs } from "antd";

const StyledTabs = styled(Tabs)`
  &.default {
    position: relative;
    z-index: 1;

    .ant-tabs-tab-btn {
      font-size: 16px;
      font-weight: 400;
    }

    .ant-tabs-ink-bar {
      background-color: var(--blue-primary);
      height: 2px !important;
    }

    .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
      color: var(--blue-primary) !important;
    }

    .ant-tabs-nav-list {
      column-gap: 32px;
    }

    .ant-tabs-tab-btn:after {
      display: none;
    }
  }

  &.button-rounded {
    .ant-tabs-ink-bar {
      display: none;
    }

    .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
      border-color: var(--blue-primary);
      background-color: var(--light-blue-primary);
      color: var(--text-light-color) !important;
    }

    .ant-tabs-tab {
      padding: 0;
    }

    .ant-tabs-nav::before {
      display: none;
    }

    .ant-tabs-tab-btn {
      padding: 9px 10px;
      border-radius: 13px;
      border: 1px solid var(--border-color-default);
      font-size: 14px;
    }

    .ant-tabs-nav-list {
      column-gap: 13px;
    }
  }
`;

export default StyledTabs;
