import {Component, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AsyncPipe} from '@angular/common';
import {Observable, map, catchError, of} from 'rxjs';
import {Account, AccountListStatus, RequestStatus} from '../model/account.model';
import {LoadingService} from '../services/loading';

@Component({
  imports: [
    AsyncPipe
  ],
  selector: 'app-accounts',
  styleUrl: './accounts.css',
  templateUrl: './accounts.html',
})
export class Accounts {

  // inject via constructor

  //constructor(private http: HttpClient) {
  //}

  // inject via inject() method
  private http = inject(HttpClient);

  // inject loadService

  public loadingService = inject(LoadingService)

  accounts$:Observable<AccountListStatus> = this.http.get<Account[]>("http://localhost:9999/EBANK-SERVICE/api/accounts")
    .pipe(
      map(resp=> {
        return {accounts : resp, status: RequestStatus.SUCCESS}
        }
      ),
      catchError((err, caught)=> {
        return of({
          status : RequestStatus.ERROR, errorMessage: err.statusText
        })
        }

      )
    );


  protected readonly RequestStatus = RequestStatus;
}
