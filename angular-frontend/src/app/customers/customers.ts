import {Component, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of} from 'rxjs';
import {Customer, CustomerListStatus, RequestStatus} from '../model/customer.model';
import {LoadingService} from '../services/loading';
import {AsyncPipe} from '@angular/common';

@Component({
  imports: [
    AsyncPipe
  ],
  selector: 'app-customers',
  styleUrl: './customers.css',
  templateUrl: './customers.html',
})
export class Customers {

  private http = inject(HttpClient);

  public loadingService = inject(LoadingService)
  customers$: Observable<CustomerListStatus> = this.http.get<Customer[]>("http://localhost:9999/CUSTOMER-SERVICE/api/customers")
    .pipe(
      map(resp=> {
          return {customers : resp, status: RequestStatus.SUCCESS}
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
