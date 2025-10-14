import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { PassportCheckEntity } from '../+state/passport-check.models';
import { HttpParams } from '@angular/common/http';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassportCheckService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedPassportCheck(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<PassportCheckEntity>>(
      `/api/wc/passportcheck/getall`,
      httpParams
    );
    // return of(
    //   {"content":[{"createdBy":"sitholeb","lastModifiedBy":"sitholeb","lastModifiedDate":"2022-02-01 13:16:16","createdDate":"2022-02-01 13:16:16","version":0,"id":68,"dateOfBirth":"1994-12-21","dateOfExpiry":"2024-01-31","documentType":"PASSPORT","gender":"MALE","givenName":"DOUGLAS ZIVAISHE","identificationNumber":"123456789","issuingState":"ZWE","lastName":"GWEERA","nationality":"ZWE","isConformICAO":false,"content":"P*ZWEGWEERA<<DOUGLAS<ZIVAISHE<<<<<<<<<<<<<<<,1234567897ZWE9412217M2401313****************"},{"createdBy":"sitholeb","lastModifiedBy":"sitholeb","lastModifiedDate":"2022-02-01 13:32:36","createdDate":"2022-02-01 13:32:36","version":0,"id":70,"dateOfBirth":"1994-12-21","dateOfExpiry":"2024-01-31","documentType":"PASSPORT","gender":"MALE","givenName":"DOUGLAS ZIVAISHE","identificationNumber":"123456789","issuingState":"ZWE","lastName":"GWEERA","nationality":"ZWE","isConformICAO":false,"content":"P*ZWEGWEERA<<DOUGLAS<ZIVAISHE<<<<<<<<<<<<<<<,1234567897ZWE9412217M2401313****************"},{"createdBy":"sitholeb","lastModifiedBy":"sitholeb","lastModifiedDate":"2022-02-01 17:57:04","createdDate":"2022-02-01 17:57:04","version":0,"id":71,"dateOfBirth":"1997-07-25","dateOfExpiry":"2029-08-26","documentType":"PASSPORT","gender":"MALE","givenName":"Philemon Bongayi","identificationNumber":"08-2140220X-13","issuingState":"ZWE","lastName":"Sithole","nationality":"ZWE","isConformICAO":false,"content":"P*ZWESITHOLE<<PHILEMON<BONGAYI<<<<<<<<<<<<<<,08<2140228ZWE9707254M2908269****************"}],"pageable":{"sort":{"empty":true,"sorted":false,"unsorted":true},"offset":0,"pageNumber":0,"pageSize":10,"paged":true,"unpaged":false},"totalPages":1,"totalElements":3,"last":true,"size":10,"number":0,"sort":{"empty":true,"sorted":false,"unsorted":true},"first":true,"numberOfElements":3,"empty":false}
      
    //   );
  }

  createPassportCheck(passportCheckDetails: PassportCheckEntity) {
    return this.apiService.post<PassportCheckEntity>(`/api/wc/passportcheck`, passportCheckDetails);
  }

  getAllPassportCheck() {
    return this.apiService.get<PassportCheckEntity[]>(`/api/wc/passportcheck/getall`);
  }

  validatePassport(passportCheckId: string | number, valid: boolean) {
    return this.apiService.post<PassportCheckEntity>(
      `/api/wc/passportcheck/validate`,{
        id: passportCheckId,
        valid: valid
      }

    );
  }
}
