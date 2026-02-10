import { useState } from "react";
import LoginForm from "component/form/LoginForm";
import ROUTES from "constant/routes";

const LoginPage = () => {
  const [defaultValue, setDefaultValue] = useState({
    username: "",
    password: "",
  });
  const onChangeValue = (evt: any) => {
    const name = evt.target.name;
    setDefaultValue({ ...defaultValue, [name]: evt.target.value });
  };
  return (
    <LoginForm
      username={defaultValue.username}
      password={defaultValue.password}
      onChangeValue={onChangeValue}
      url={`/${ROUTES.STAFF}`}
    />
  );
};

export default LoginPage;
