import {Account} from './account.model';

export interface Customer {
  id? : number,
  name? : string,
  email? : string
}

export enum RequestStatus {
  SUCCESS, ERROR
}

export interface CustomerListStatus {
  customers? : Customer[],
  status? : RequestStatus,
  errorMessage? : string
}


