interface MealDetails {
  mainFoodForm: string;
  sideDishForm: string;
  thickenerForm: string;
  mealAssistance: string;
  eatingUtensils: string;
  preferences: string;
  allergies: string;
}

interface BodyPartsDetails {
  neck: string;
  upperLimb: string;
  waist: string;
  hipJoint: string;
  lowerLimb: string;
  vision: string;
  glasses: string;
  hearing: string;
  speech: string;
}

interface MobilityDetails {
  mobilityForm: string;
  movement: string;
  standing: string;
  sitting: string;
}

interface BathingDetails {
  bodyWashing: string;
  hairWashing: string;
  clothingManagement: string;
  grooming: string;
}

interface ExcretionDetails {
  excretionForm: string;
  urination: string;
  defecation: string;
  incontinence: string;
}

interface OralCavityDetails {
  chewing: string;
  swallowing: string;
  dentures: string;
}

interface MentalStateDetails {
  cognitiveLevel: string;
  expression: string;
  comprehension: string;
  wandering: string;
  violence: string;
  delusions: string;
  refusal: string;
}

interface MedicalCareDetails {
  treatment: string;
  medication: string;
}

export interface IAssessmentSheet2 {
  key: string;
  creationDate: string;
  meal: MealDetails;
  bodyParts: BodyPartsDetails;
  mobility: MobilityDetails;
  bathing: BathingDetails;
  excretion: ExcretionDetails;
  oralCavity: OralCavityDetails;
  mentalState: MentalStateDetails;
  medicalCare: MedicalCareDetails;
  // Thêm bất kỳ trường bổ sung nào cần thiết ở đây
}

export interface IStaff {
  id: number;
  last_name: string;
  first_name: string;
  cellphone_number: string;
  telephone_number: string;
  birth_date: string;
  sex: string;
  last_name_kana: string;
  first_name_kana: string;
  zipcode: string;
  district: string;
  city: string;
  street: string;
  nurse_code: string;
  my_number: string;
  building_name: string;
  contact_relatives: IContact[];
  degree: IDegree;
  family_name: string;
  name_kana: string;
}

export interface IAssessmentSheet1 {
  creationDate: string;
  lifeExperience: string;
  dailyRhythm: string;
  dailyChallenges: string;
  otherConsiderations: string;
  personality: string;
  hobbies: string;
  familyStatus: string;
}

export interface IPatient {
  id: number;
  insurance_card?: any;
  patient_receipt: any;
  usage_billing_normal: any;
  usage_billing_disability: any;
  rent_billing: any;
  cellphone_number: string;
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
  current_illness_history: any;
  family_interview: any;
  personal_interview: any;
  patient_code: string;
  building_name: string;
  family_name: string;
  name_kana: string;
  equipent_payment: any;
  service_payment: any;
  potoro_payment: any;
  contact_relatives: IContact[];
  hospital: IHospital;
  age: number
}

export interface IHospital {
  id: number;
  name: string;
  clinical_department: string;
  phone: string;
  address: string;
}

export interface IContact {
  id: number;
  name: string;
  relationship: string;
  cellphone_number: string;
  telephone_number: string;
  address: string;
}

export interface IDegree {
  id: number;
  name: string;
  expired_date: string;
  status: string;
}

export interface IPublicExpense {
  id: number;
  beneficiary_number: string;
  benefit_rate: number;
  cost_number: string;
  end_date: string;
  payment_amount: number;
  start_date: string;
  system_name: string;
  patient: IPatient;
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

export interface ITreatmentType {
  id: number;
  name: string;
  patient_type: string;
  rate: number;
}

export interface IDistrict {
  id: number;
  name: string;
  cities: ICity[];
}

export interface ICity {
  id: number;
  name: string;
  addresses: IAddress[];
}

export interface IAddress {
  id: number;
  name: string;
}

export interface IResponseApi<T> {
  data: T;
  status: number;
  statusText: string;
}

export interface INotificationCategory {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface INotification {
  id: number;
  poster: string;
  content: string;
  created_at: string;
  deployment_date: string;
  sender_id: number;
  senter_type: string;
  unread_count: number;
  patient?: IPatient;
  notification_category?: INotificationCategory;
}
