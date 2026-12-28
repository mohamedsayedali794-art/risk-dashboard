export interface PendingAction {
  actionId: string;
  onboardingSessionId: string;
  actionType: number;
  createdAt: string;
  makerId: string;
  makerName: string;
  clientId: string;
  clientName: string;
  mobileNumber: string;
  sessionStatus: number;
  sessionStatusName: string;
  limitType: number;
  productType: number;
}

export interface PendingActionsResponse {
  isSuccess: boolean;
  statusCode: number;
  errorMessage: string | null;
  errors: string[] | null;
  content: {
    items: PendingAction[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
  };
}



export interface singleclientAction {
  isSuccess:    boolean;
  statusCode:   number;
  errorMessage: string;
  errors:       null;
  content:      Content;
}

export interface Content {
  actionId:            string;
  onboardingSessionId: string;
  actionType:          number;
  actionStatus:        number;
  createdAt:           Date;
  makerId:             string;
  clientId:            string;
  clientName:            string;
  nationalId:          string;
  mobileNumber:        string;
  limitType:           number;
  productType:         number;
  sessionStatus:       number;
  sessionStatusName:   string;
  payload:             Payload;
  checkerId:           null;
  checkerNotes:        null;
  reviewedAt:          null;
  addQuestionPayload:   AddQuestionPayload | null;
   approvePayload: ApprovePayload | null;
  rejectPayload: RejectPayload | null;
}

export interface Payload {
  Text:       string;
  TextAR:     string;
  Answers:    Answer[];
  Answered:   boolean;
  AnswerType: number;
  HasAnswers: boolean;
}

export interface Answer {
  Weight:       number;
  AnswerText:   string;
  DocumentType: DocumentType;
}

export interface DocumentType {
  Name:        string;
  IsRequired:  boolean;
  Description: string;
}


export interface AddQuestionPayload {
  text: string;
  textAR: string;
  answered: boolean;
  hasAnswers: boolean;
  answerType: number;
  answers: Answer[];
}
export interface ApprovePayload {
  proposedLimit: number;
  notes: string;
}
export interface RejectPayload {
  notes: string;
}
export interface Answer {
  answerText: string;
  weight: number;
  documentType: DocumentType;
}
export interface DocumentType {
  name: string;
  description: string;
  isRequired: boolean;
}