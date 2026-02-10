import { IEvalueOne } from "types/admin";

export type IEvalueOnesResponse = {
  evalue_ones: IEvalueOne[];
  page: number;
  total_items: number;
  total_pages: number;
};
