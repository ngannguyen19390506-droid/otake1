import { Navigate } from 'react-router-dom'
import { getCookie } from 'utils/cookie'




const PrivateRoute = ({ children }: any) => {
  const token = getCookie('TOKEN_ID_OTAKE')
  if (token) {
    return children
  } else {
    return <Navigate to="/login" />
  }
}

export default PrivateRoute
