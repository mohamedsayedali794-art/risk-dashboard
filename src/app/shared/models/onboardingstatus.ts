export enum Onboardingstatus {
    InProgress =6,
    pendingOnClient=7,
    PendingApprovalOnSystem=8,
    Approved =9,
    Rejected =10,
}

export enum Gender {
  Male = 'M',
  Female = 'F' ,
}

export enum ActionType{
  AddQuestion =1,
  Approve =2,
  Reject=3
}

export enum LimitType{
  None =0,
  InstantLimit  =1,
  FullLimit =2,
  
}
export enum ProductType{
  Corporatre =1,
  WhiteGoods=2
  
}

export enum AnswerType {
 Text = 1,
 YesNo = 2,
 ChooseOne = 3
}