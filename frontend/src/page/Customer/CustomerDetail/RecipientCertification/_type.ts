import { Dispatch } from "react";

export type TypeRecipient = {
  id: number;
  business_code: string;
  recipient_code: string;
  service_content: string;
  contract_allocation_amount: number;
  contract_date: string;
  service_end_date: string;
  applicable_start_date: string;
  user_burden_percentage: string;
  monthly_cost_limit: number;
  created_at: string;
  updated_at: string;
};

export type TypeResListRecipient = {
  page: number;
  total_page: number;
  total_items: number;
  recipients: TypeRecipient[];
};

export type TypeStateNavigate = {
  setInforNavigate: Dispatch<
    React.SetStateAction<{
      recipientId: number | null;
      action: "create" | "edit";
    } | null>
  >;
  inforNavigate: {
    recipientId: number | null;
    action: "create" | "edit";
  } | null;
};
