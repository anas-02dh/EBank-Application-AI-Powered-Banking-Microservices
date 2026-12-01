export interface Account {
  id? : string;
  createdAt? : string;
  balance? : string;
  type? : string;
  customerId? : number
}

export enum RequestStatus {
  SUCCESS, ERROR
}

export interface AccountListStatus {
  accounts? : Account[],
  status? : RequestStatus,
  errorMessage? : string
}
