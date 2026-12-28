
export interface User {
    isSuccess:    boolean;
    statusCode:   number;
    errorMessage: null;
    errors:       null;
    content:      Content;
}

export interface Content {
    riskId:           string;
    name:             string;
    type:             string;
    fullName:         string;
    nationalId:       string;
    accessToken:      string;
    minutestoExpire:  number;
    refreshToken:     string;
    refTokenExpireAt: Date;
}


