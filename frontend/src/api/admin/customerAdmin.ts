import { REST_API_CUSTOMER } from "api/apiConstant";
import axiosClient from "api/axiosClient";
import {
  ICreateCustomer,
  ICustomerPayload,
} from "page/Customer/CustomerDetail/AssessmentSheet/config";
import { generatePath } from "react-router-dom";
import store from "store";

const getCurrentRole = () => store.getState().user?.role;

export const createCustomerAssessmentSheetOne = async (
  payload: ICustomerPayload
): Promise<ICreateCustomer> => {
  const route = `${getCurrentRole()}${
    REST_API_CUSTOMER.CREATE_CUSTOMER_ASSESSMENT_SHEET_ONE.uri
  }`;
  return axiosClient.post(route, payload).then((res) => res.data);
};

export const getCustomerAssessmentSheetOne = async (
  id: string
): Promise<ICustomerPayload> => {
  const route = `${getCurrentRole()}${generatePath(
    REST_API_CUSTOMER.GET_CUSTOMER_ASSESSMENT_SHEET_ONE_DETAIL.uri,
    {
      id,
    }
  )}`;
  return axiosClient.get(route).then((res) => res.data);
};

export const updateCustomerAssessmentSheetOne = async (
  id: string,
  payload: ICustomerPayload
): Promise<ICreateCustomer> => {
  const route = `${getCurrentRole()}${generatePath(
    REST_API_CUSTOMER.UPDATE_CUSTOMER_ASSESSMENT_SHEET_ONE.uri,
    { id }
  )}`;
  return axiosClient.put(route, payload).then((res) => res.data);
};
