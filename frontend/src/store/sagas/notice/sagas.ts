import { all } from "redux-saga/effects";
import noticeSaga from "./noticeSaga";
import hsAdminNoticeSaga from "./hsAdminNoticeSaga";

export default function* rootSaga() {
  yield all([noticeSaga(), hsAdminNoticeSaga()]);
}
