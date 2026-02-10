import { isEmpty } from "lodash";

export const validateUsername = (username: string) =>
  String(username).match(/^[A-Za-z0-9_]+$/);

export const validateBody = (body: Object) => {
  if (isEmpty(body)) {
    return {};
  }

  return Object.entries(body).reduce((acc, [key, value]) => {
    if (!!value) {
      Object.assign(acc, {
        [key]: value,
      });
    }

    return acc;
  }, {});
};
