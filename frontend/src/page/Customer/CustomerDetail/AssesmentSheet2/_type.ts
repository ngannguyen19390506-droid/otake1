import { IEvalueTwo } from "types/admin";

export type IEvalueTwosResponse = {
  evalue_twos: IEvalueTwo[];
  page: number;
  total_items: number;
  total_pages: number;
};

export type IUpdateEvalueResponse = {
  success: string;
};
