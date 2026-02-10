import Header from "component/header/Header";
import Sidebar from "component/sidebar";
import React from "react";
import { RightOutlined } from "@ant-design/icons";

const LayoutBody = ({ children }: any) => {
  return (
    <div style={{ color: 'black', display: 'flex', fontFamily: 'Hiragino Sans, W3' }}>
      <div >
        <Sidebar width="228px" />
      </div>
      <div>
        <Header title="" isMenu />
        <div className="w-full h-full px-8 py-6 bg-[#f4f5f5]">
          <div className="text-left mb-5">
            <div className="mb-12 text-[12px] flex" style={{ alignItems: 'center', color: 'var(--header-color)' }}>
              HOME <span className="mx-2"> <RightOutlined style={{ fontSize: 9, marginLeft: 5, display: 'flex' }} /></span>介護記録・履歴
            </div>

          </div>

          <div >{children}</div>
        </div>
      </div>
    </div>
  );
};

export default LayoutBody;
