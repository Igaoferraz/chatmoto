
export type SenderType = 'bot' | 'user';

export interface Message {
  id: string;
  text: string;
  sender: SenderType;
  timestamp: Date;
}

export enum FlowStep {
  NAME = 0,
  WHATSAPP = 1,
  BIKE_MODEL = 2,
  ACQUISITION_TYPE = 3,
  PAYMENT_METHOD = 4,
  ENTRY_VALUE = 5,
  CREDIT_STATUS = 6,
  FINAL = 7
}

export interface UserData {
  name: string;
  whatsapp: string;
  bikeModel: string;
  acquisitionType: string;
  paymentMethod: string;
  entryValue: string;
  creditStatus: string;
}
