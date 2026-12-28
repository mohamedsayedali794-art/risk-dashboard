
export interface Client {
    isSuccess:    boolean;
    statusCode:   number;
    errorMessage: null;
    errors:       null;
    content:      Content;
}

export interface Content {
    items:      Item[];
    totalCount: number;
    pageNumber: number;
    pageSize:   number;
}

// export interface Item {
//     onboardingId:       string;
//     fullName:           string;
//     onboardingStatus:   number;
//     nationalIdFrontImg: null;
//     nationalIdBackImg:  null;
//     selfieImg:          null;
//     lastActionRiskName: string;
//     lastActionDesc:     string;
//     lastActionDate:     Date;
// }
export interface Item {
    onboardingId:       string;
    fullName:           string;
    limitType:          number;
    onboardingStatus:   number;
    nationalIdFrontImg: string;
    nationalIdBackImg:  string;
    selfieImg:          string;
    mobileNumber:       string;
    nationalId:         null;
    lastActionRiskName: string;
    lastActionDesc:     string;
    lastActionDate:     Date;
}
