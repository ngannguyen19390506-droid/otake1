import { useState } from "react"
import LoginForm from "component/form/LoginForm"
import { CLIENTPATH } from "route"

/**Chau Tran: Add screen Menu Client "メインメニュー" */
const LoginClientPage = () => {
  const [defaultValue, setDefaultValue] = useState({
    username: '',
    password: ''
  });

  const onChangeValue = (evt: any) => {
    const name = evt.target.name
    setDefaultValue({ ...defaultValue, [name]: evt.target.value })
  }
  
  return (
    <LoginForm username={defaultValue.username} password={defaultValue.password} onChangeValue={onChangeValue} url={CLIENTPATH.menu} />
  )
}
export default LoginClientPage