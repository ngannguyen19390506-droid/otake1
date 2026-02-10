interface IEvalueOne {
  daily_life_challenges?: string;
  daily_rhythm_of_life?: string;
  life_history?: string;
  note?: string;
  character?: string;
  hobbies?: string;
  family_circumstances?: string;
  special_notes?: string;
  id: number;
  created_at: string;
  created_date?: string;
}

export type IPatientStatus = "assigned" | "not_assign" | "not_enough_assign";

interface IShiftCalendarData {
  patient_id: number;
  patient_name: string;
  status: IPatientStatus;
}

interface IShiftCalendar {
  date: string;
  data: IShiftCalendarData[];
}

interface IEvalueTwo {
  id: number;
  created_at: string;
  staple_food_opt: string;
  staple_food_txt: string;
  side_dish_opt: string;
  side_dish_txt: string;
  thoromi_opt: string;
  thoromi_txt: string;
  assistance_opt: string;
  assistance_txt: string;
  tool_opt: string;
  tool_txt: string;
  hobby_goods_opt: string;
  hobby_goods_txt: string;
  allergy_opt: string;
  allergy_txt: string;
  head_opt: string;
  head_txt: string;
  upper_limbs_opt: string;
  upper_limbs_txt: string;
  waist_opt: string;
  waist_txt: string;
  hip_joint_opt: string;
  hip_joint_txt: string;
  lower_limbs_opt: string;
  lower_limbs_txt: string;
  eyesight_opt: string;
  eyesight_txt: string;
  glasses_opt: string;
  glasses_txt: string;
  hearing_opt: string;
  hearing_txt: string;
  language_opt: string;
  language_txt: string;
  morphology_opt: string;
  morphology_txt: string;
  move_opt: string;
  move_txt: string;
  standing_position_opt: string;
  standing_position_txt: string;
  seat_opt: string;
  seat_txt: string;
  wash_body_opt: string;
  wash_body_txt: string;
  hair_washing_opt: string;
  hair_washing_txt: string;
  attaching_and_detaching_opt: string;
  attaching_and_detaching_txt: string;
  plastic_surgery_opt: string;
  plastic_surgery_txt: string;
  excretion_form_opt: string;
  excretion_form_txt: string;
  urge_to_urinate_opt: string;
  urge_to_urinate_txt: string;
  convenience_opt: string;
  convenience_txt: string;
  incontinence_opt: string;
  incontinence_txt: string;
  chew_opt: string;
  chew_txt: string;
  swallowing_opt: string;
  swallowing_txt: string;
  denture_opt: string;
  denture_txt: string;
  understanding_opt: string;
  understanding_txt: string;
  expression_of_meaning_opt: string;
  expression_of_meaning_txt: string;
  understand_opt: string;
  understand_txt: string;
  wander_opt: string;
  wander_txt: string;
  violence_opt: string;
  violence_txt: string;
  delusion_opt: string;
  delusion_txt: string;
  rejection_opt: string;
  rejection_txt: string;
  treatment_opt: string;
  treatment_txt: string;
  dosage_opt: string;
  dosage_txt: string;
  created_date?: string;
}

interface IScheduleDate {
  date: string;
  end_time: string;
  id: number;
  nurse: any;
  nurse_id: any;
  nursing_care_history: any;
  scheduleable: any;
  start_time: string;
  time_range: string;
}

interface IChangeHistory {
  after_change: string;
  before_change: string;
  changeable_type: string;
  changed_attribute: string;
  date: string;
  id: number;
}

interface PatientSchedule {
  shift_type: string;
  schedules: Schedule[];
}

interface Schedule {
  created_at: string;
  is_history: boolean;
  label: string;
  patient_id: number;
  patient_name: string;
  service_name: string;
  end_time_format: string;
  start_time_format: string;
  history_start_time_format: string;
  history_end_time_format: string;
  schedule_date_id: string;
  nursing_care_history_id?: string;
  time: string;
  nursing_staff: {
    family_name: string;
    id: number;
  };
  scheduleable: {
    id: number;
    start_time: string;
    end_time: string;
  };
  numOfSections: number;
  offset: number;
}

export interface Nurse {
  age: number;
  birth_date: string;
  building_name: string;
  cellphone_number: string;
  city: string;
  district: string;
  family_name: string;
  first_name: string;
  first_name_kana: string;
  id: number;
  join_date: string;
  last_name: string;
  last_name_kana: string;
  my_number: string;
  name_kana: string;
  nurse_code: string;
  sex: string;
  status: string;
  street: string;
  telephone_number: string;
  zipcode: string;
}
interface NursingCareHistoryI {
  id: number;
  family_name: string;
  cellphone_number: string;
  address: string;
  status: string;
  operation: string;
  nurse: Nurse;
  patient: Patient;
  street: string;
  district: string;
  city: string;
  zipcode: string;
  updated_at: string;
  schedule_date_id: string;
  updated_time: string;
  service: IService;
  schedule_date: IScheduleDate;
}

interface Patient {
  id: number;
  cellphone_number: null;
  telephone_number: string;
  birth_date: string;
  sex: string;
  last_name: string;
  first_name: string;
  last_name_kana: string;
  first_name_kana: string;
  zipcode: string;
  district: string;
  city: string;
  street: string;
  status: string;
  period_contract: string;
  current_illness_history: null;
  family_interview: null;
  personal_interview: null;
  patient_code: string;
  building_name: null;
  family_name: string;
  name_kana: string;
  equipent_payment: null;
  service_payment: null;
  potoro_payment: null;
  patient_receipt: null;
  can_implement_payment_history: boolean;
  payment_history: Paymenthistory;
  usage_billing_normal: null;
  usage_billing_disability: null;
  rent_billing: null;
  insurance_card: null;
  age: number;
  residence: string;
}

interface Paymenthistory {
  status: string;
  expected_date: string;
}
interface IService {
  id: number;
  service_name: string;
  service_code: string;
  created_at: string;
  updated_at: string;
  unit_price: number;
  patient_type: "disability" | "normal";
}

interface IRecipient {
  id: number;
  business_code: string;
  recipient_code: string;
  service_content: string;
  contract_allocation_amount: string;
  contract_date: string;
  service_end_date: string;
  applicable_start_date: string;
  user_burden_percentage: string;
  monthly_cost_limit: string;
  patient_id: number;
  created_at: string;
  updated_at: string;
}

interface IClient {
  id: number;
  cellphone_number: null | string;
  telephone_number: string;
  birth_date: string;
  sex: string;
  last_name: string;
  first_name: string;
  last_name_kana: string;
  first_name_kana: string;
  zipcode: string;
  district: string;
  city: string;
  street: string;
  status: string;
  period_contract: string;
  current_illness_history: null | string;
  family_interview: null | string;
  personal_interview: null | string;
  patient_code: string;
  building_name: null | string;
  family_name: string;
  name_kana: string;
  equipent_payment: null | string;
  service_payment: null | string;
  potoro_payment: null | string;
  patient_receipt: null | string;
  can_implement_payment_history: boolean;
  payment_history: {
    status: string;
    expected_date: string;
  };
  usage_billing_normal: null | string;
  usage_billing_disability: null | string;
  rent_billing: null | string;
  insurance_card: null | string;
  age: number;
  residence: string;
  hex_color: null | string;
  leave_date: null | string;
  contact_relatives: Array<{
    id: number;
    name: string;
    relationship: string;
    cellphone_number: string;
    telephone_number: string;
    address: string;
  }>;
  hospital: {
    id: number;
    name: string;
    clinical_department: string;
    phone: string;
    address: string;
  };
  recipients: Array<null | IRecipient>;
}
export interface IProfile {
  id: number;
  facility_name: string;
  zipcode: string;
  district: string;
  city: string;
  street: string;
  building_name: null | string;
  created_at: string;
  updated_at: string;
  mobile_phone: string;
  fax: null | string;
  business_number: null | string;
  grade_registration: null | string;
  rate_registration: null | string;
  day_payment: string;
}

interface IInsuranceCard {
  id: number;
  patient_id: number;
  insurance_name: string;
  insurance_number: string;
  start_insurance: string;
  end_insurance: string;
  insurance_company_number: string;
  certification_department: string;
  release_date: null | string;
  certification_date: null | string;
  start_validate: string;
  end_validate: string;
  care_level: string;
  home_care_office_input_first: null | string;
  care_application_start_date: string;
  responsible_policy_management: string;
  comprehensive_support_center: null | string;
  announcement_date: string;
  benefit_limit: number;
  start_date_apply_benefits: string;
  created_at: string;
  updated_at: string;
  home_care_office_type: string;
  home_care_office_input_second: null | string;
  zipcode: null | string;
  city: null | string;
  district: null | string;
  street: null | string;
  home_care_support_office_name: null | string;
}

interface IHistory {
  id: number;
  patient_id: number;
  nurse_id?: number;
  division: string;
  defecation?: number;
  full_body_bath: any;
  complexion?: string;
  sweating?: string;
  environmental_arrangement: any;
  consultation_assistance: any;
  note: any;
  toilet_assistance: any;
  diaper_check: any;
  pad_confirmation: any;
  urination?: number;
  urinal_cleaning: any;
  maintain_posture: any;
  hydration: any;
  eating_assistance: any;
  cleaning: any;
  full_body_bath_procedure: any;
  washing_hair: any;
  washbasin: any;
  oral_care: any;
  dressing_assistance: any;
  position_exchange: any;
  transfer_assistance: any;
  watch_over: any;
  created_at: string;
  updated_at: string;
  schedule_date_id: number;
  service_id: number;
  service_type_id: number;
  start_time: string;
  end_time: string;
  physical_care?: string;
  record: any;
  start_time_format: string;
  end_time_format: string;
  updated_time: string;
  blood_pressure?: string;
  temperature: any;
  is_staff_update?: boolean;
  summary?: string;
}

export interface IShift {
  date: string;
  schedules: Array<{
    id: number;
    scheduleable_type: string;
    scheduleable_id: number;
    date: string;
    created_at: string;
    updated_at: string;
    nurse_id: number;
    status: string;
    start_time: string;
    end_time: string;
    previous_data: null | string;
    start_time_format: string;
    end_time_format: string;
    shift_type: string;
    plan: number;
    actual: number;
    nursing_care_history: {
      id: number;
      patient_id: number;
      nurse_id: number;
      division: string;
      defecation: number;
      full_body_bath: null | string;
      complexion: string;
      sweating: string;
      environmental_arrangement?: boolean;
      consultation_assistance?: boolean;
      note: null | string;
      toilet_assistance: null | string;
      diaper_check: null | string;
      pad_confirmation: null | string;
      urination: number;
      urinal_cleaning: null | string;
      maintain_posture: null | string;
      hydration: null | string;
      eating_assistance: null | string;
      cleaning: null | string;
      full_body_bath_procedure: null | string;
      washing_hair: null | string;
      washbasin: null | string;
      oral_care: null | string;
      dressing_assistance: null | string;
      position_exchange: null | string;
      transfer_assistance: null | string;
      watch_over: null | string;
      created_at: string;
      updated_at: string;
      schedule_date_id: number;
      service_id: number;
      service_type_id: number;
      start_time: string;
      end_time: string;
      physical_care: string;
      record?: boolean;
      start_time_format: string;
      end_time_format: string;
      updated_time: string;
      blood_pressure: string;
      temperature?: string;
      is_staff_update?: boolean;
      summary: string;
    };
  }>;
}
export interface IItemPaymentReceiptNotice {
  care_plan_sum?: number;
  client: IClient;
  recipient: null | IRecipient;
  profile: IProfile;
}

export interface IItemService {
  client: IClient;
  profile: IProfile;
  insurance_card: IInsuranceCard;
  shifts: IShift[];
  recipient: null | IRecipient;
}

export interface ICareCategorySetting {
    id: number,
    name: string,
    unit: number,
    price: number
}
export interface INurseRecord {
  id: number;
  patient_id: number;
  nurse_id: number;
  division: string;
  defecation: number;
  full_body_bath: string | null;
  complexion: string;
  sweating: string | null;
  environmental_arrangement: string | null;
  consultation_assistance: string | null;
  note: string | null;
  toilet_assistance: string | null;
  diaper_check: string | null;
  pad_confirmation: string | null;
  urination: number;
  urinal_cleaning: string | null;
  maintain_posture: string | null;
  hydration: string | null;
  eating_assistance: string | null;
  cleaning: string | null;
  full_body_bath_procedure: string | null;
  washing_hair: string | null;
  washbasin: string | null;
  oral_care: string | null;
  dressing_assistance: string | null;
  position_exchange: string | null;
  transfer_assistance: string | null;
  watch_over: string | null;
  schedule_date_id: number;
  service_id: number;
  service_type_id: number;
  start_time: string;
  end_time: string;
  start_time_format: string;
  end_time_format: string;
  physical_care: string | null;
  record: string | null;
  created_at: string;
  updated_at: string;
  blood_pressure: string | null;
  temperature: string | null;
  updated_time: string;
  nurse: Nurse;
  patient: Patient;
  schedule_date: IScheduleDate;
  service: Service;
  service_type: ServiceType;
}

export interface IPatient {
  id: number;
  cellphone_number: string | null;
  telephone_number: string | null;
  birth_date: string;
  sex: string;
  last_name: string;
  first_name: string;
  last_name_kana: string;
  first_name_kana: string;
  zipcode: string;
  district: string;
  city: string;
  street: string;
  status: string;
  period_contract: string | null;
  current_illness_history: string | null;
  family_interview: string | null;
  personal_interview: string | null;
  patient_code: string;
  building_name: string | null;
  family_name: string;
  name_kana: string;
  equipent_payment: string | null;
  service_payment: string | null;
  potoro_payment: string | null;
  patient_receipt: string | null;
  can_implement_payment_history: boolean;
  payment_history: Paymenthistory;
  usage_billing_normal: string | null;
  usage_billing_disability: string | null;
  rent_billing: string | null;
  insurance_card: InsuranceCard;
  age: number;
  residence: string;
  hex_color: string | null;
  leave_date: string | null;
  home_care_support_office_name: string | null;
}


export interface InsuranceCard {
  id: number;
  patient_id: number;
  insurance_name: string;
  insurance_number: string;
  start_insurance: string;
  end_insurance: string;
  insurance_company_number: string;
  certification_department: string;
  release_date: string | null;
  certification_date: string | null;
  start_validate: string;
  end_validate: string;
  care_level: string;
  home_care_office_input_first: string | null;
  care_application_start_date: string;
  responsible_policy_management: string;
  comprehensive_support_center: string | null;
  announcement_date: string;
  benefit_limit: number;
  start_date_apply_benefits: string;
  created_at: string;
  updated_at: string;
  home_care_office_type: string;
  home_care_office_input_second: string | null;
  zipcode: string | null;
  city: string | null;
  district: string | null;
  street: string | null;
  home_care_support_office_name: string | null;
}

export interface IService {
  id: number;
  service_code: string;
  service_name: string;
  unit_price: number;
}

export interface IServiceType {
  id: number;
  detail: string;
}
