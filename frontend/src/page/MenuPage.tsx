import { useNavigate } from "react-router-dom";
import staffApi from "api/staffApi";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "store";
import Header from "component/header/Header";

const MenuPage = () => {
  const [dataHoliday, setDataHoliday] = useState([]);
  const navigate = useNavigate();
  const [isRequest, setIsRequest] = useState(false);
  const user = useSelector((state: RootState) => state.user);

  let nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1);
  nextMonth.toISOString();

  const getHolidayData = async () => {
    const idToken = Cookies.get("access_token");
    const res = await staffApi.getHolidayStatus(idToken);
    if (res.data) {
      setIsRequest(res.data.next_month_shift_request);
    }
  };

  useEffect(() => {
    getHolidayData();
  }, []);

  return (
    <div>
      <Header title={`メインメニュー`} isMenu="true" />
    </div>
  );
};

export default MenuPage;
