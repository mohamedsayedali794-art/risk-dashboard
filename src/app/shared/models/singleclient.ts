import { Gender } from "./onboardingstatus";

export interface Singleclient {
    isSuccess:    boolean;
    statusCode:   number;
    errorMessage: null;
    errors:       null;
    content:      Content;
}

export interface Content {
    onboardingId:       string;
    clientId:           string;
    fullName:           string;
    nationalId:         string;
    mobileNumber:       string;
    jobTitle:           string;
    address:            string;
    state:              string;
    dateOfBirth:        Date  ;
    gender:             Gender;
    maritalStatus:      string;
    nationality:        string;
    status:             number;
    statusName:         string;
    proposedLimit:      number;
    riskUserId:         string;
    makerUserId:        string;
    makerDecisionAt:    Date;
    nationalIdFrontImg: string;
    nationalIdBackImg:  string;
    selfieImg:          string;
    // pendingForRisk:     PendingForRisk[];
    questionnaire:      Questionnaire[];
    riskQuestions:      RiskQuestion[];
    recentActions:      RecentAction[];
}

export interface riskQuestions {
    questionId:         string;
    questionText:       string;
    answerType:         number;
    answerTypeName:     string;
    answered:           boolean;
    clientAnswerText:   null;
    clientAnsweredAt:   null;
    optionAnswers:      string[];
    needsRiskAttention: boolean;
}


export interface Questionnaire {
    questionId:   string;
    questionText: string;
    answerText:   string;
    answeredAt:   Date;
    documents:    Document[];
}

export interface ClientDocument {
    documentId:         string;
    documentName:       string;
    documentPath:       string;
    uploadStatus:       number;
    uploadStatusName:   string;
    riskAction:         number;
    riskActionName:     string;
    notes:              null | string;
    rejectionReason:    null;
    createdAt:          Date;
    updatedAt:          Date | null;
    needsRiskAttention: boolean;
}
export interface HistoryResponse {
  isSuccess: boolean;
  statusCode: number;
  errorMessage: string | null;
  errors: any;
  content: RecentAction[];
}

export interface RecentAction {
    id:          string;
    actionType:  string;
    description: string;
    riskName:    string;
    createdAt:   string;
}

export interface RiskQuestion {
    questionId:         string;
    questionText:       string;
    answerType:         number;
    answerTypeName:     string;
    answered:           boolean;
    clientAnswerText:   null;
    clientAnsweredAt:   null;
    optionAnswers:      string[];
    needsRiskAttention: boolean;
}
