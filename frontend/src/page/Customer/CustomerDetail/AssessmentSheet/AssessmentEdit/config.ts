export type IUpdateEvalueResponse = {
  success: string;
};

export interface ICustomerPayload {
  id?: string;
  patient_id: number;
  average_blood_pressure: string;
  temp: string;
  heartbeat: string;
  pre_history: string;
  daily_life_challenges: string;
  note?: string;
  character: string;
  hobbies?: string;
  family_circumstances?: string;
  special_notes?: string;
}

export interface ICustomerMapping {
  patientId: number;
  avgBloodPressure: string;
  normalTemperature: string;
  lifeHistory: string;
  dailyRythm: string;
  dailyLifeChallenge: string;
  notes?: string;
  character: string;
  hobbies?: string;
  familySituation?: string;
  specialNote?: string;
}

export interface ICreateCustomer {
  patient_id?: string;
  success?: string;
  error?: string;
}

export const assessmentMapping = <T extends ICustomerMapping>(value: T) => {
  const {
    patientId,
    avgBloodPressure,
    normalTemperature,
    dailyRythm,
    dailyLifeChallenge,
    lifeHistory,
    notes,
    character,
    hobbies,
    familySituation,
    specialNote,
  } = value;

  return {
    patient_id: patientId,
    average_blood_pressure: avgBloodPressure,
    temp: normalTemperature,
    pre_history: lifeHistory,
    heartbeat: dailyRythm,
    daily_life_challenges: dailyLifeChallenge,
    note: notes,
    character,
    hobbies,
    family_circumstances: familySituation,
    special_notes: specialNote,
  };
};

export const assessmentDataMapping = <T extends ICustomerPayload>(value: T) => {
  const {
    patient_id,
    average_blood_pressure,
    temp,
    heartbeat,
    pre_history,
    daily_life_challenges,
    note,
    character,
    hobbies,
    family_circumstances,
    special_notes,
  } = value;

  return {
    patientId: patient_id,
    avgBloodPressure: average_blood_pressure,
    normalTemperature: temp,
    dailyRythm: heartbeat,
    dailyLifeChallenge: daily_life_challenges,
    lifeHistory: pre_history,
    notes: note,
    character,
    hobbies,
    familySituation: family_circumstances,
    specialNote: special_notes,
  };
};

export const assessmentField = {
  avgBloodPressure: "平均血圧",
  normalTemperature: "平熱",
  lifeHistory: "生活歴",
  dailyRythm: "1日の生活リズム",
  dailyLifeChallenge: "日常生活の課題",
  notes: "その他注意事項",
  character: "性格",
  hobbies: "趣味・レク",
  familySituation: "家族状況",
  specialNote: "特記・他サービス利用",
};
