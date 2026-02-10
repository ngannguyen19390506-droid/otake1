
import { SHIFT_REGISTRATION } from '../apiConstant';
import BaseApi from 'api/baseApi';

class UserApi extends BaseApi {
  getList(body: {
    per: number,
    page: number
  }) {
    return this.get(SHIFT_REGISTRATION, body);
  }
}
export default UserApi;
