
import { LOGIN_ADMIN } from '../apiConstant';
import BaseApi from 'api/baseApi';

class LoginAdminApi extends BaseApi {
    login(body: {
        user_code: string,
        password: string
    }) {
        return this.post(LOGIN_ADMIN, body);
    }
}
export default LoginAdminApi;
