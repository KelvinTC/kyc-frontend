import { Inject, Injectable } from '@angular/core';
import { of } from 'rxjs';
import { Router } from '@angular/router';
import { Authenticate, LoginResponse, OTP, UserProfile } from '../+state/auth.models';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserDataService } from '@kyc/user-management/users/data-access';

const tokenResponse: LoginResponse = {
  "message": "a6d000a8-463f-46fe-b4be-b3a22430efc0",
  "success": true,
}

const otpResponse: UserProfile ={
  "accessToken": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJzaXRob2xlYiIsImlhdCI6MTY0MzczNDg2NywiZXhwIjoxNjQzNzQ0ODY3fQ.LoEwxu7UD1EIoo6Mb01Gx8L2wx0A5Sy22eQION3krvNi_NTt4TjsT7Aglfo5lI2RIDzjVfwu6SUfIazcFOaUJA",
  "tokenType": "Bearer",
  "username": "a6d000a8-463f-46fe-b4be-b3a22430efc0",
  "email": "a6d000a8-463f-46fe-b4be-b3a22430efc0",
  "mobile": "a6d000a8-463f-46fe-b4be-b3a22430efc0",
  "branchId": "a6d000a8-463f-46fe-b4be-b3a22430efc0",
  "roles": ['BASIC_USER']

}

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  constructor(
    private router: Router,
    private _httpClient: HttpClient,
    @Inject('BaseUrl') private _baseUrl: string,
    private userData: UserDataService
  ) {}

  login(authenticate: Authenticate, header: string) {
    const httpOptions = {
  headers: new HttpHeaders({'Content-Type': 'application/json','Accept': '*/*'})
}

    
    const s = new URLSearchParams(Object.entries(authenticate)).toString();
    return this._httpClient.post<LoginResponse>(`${this._baseUrl}/api/login`,authenticate,httpOptions);
    //return of(tokenResponse);
  }



  sendOtp(otp: OTP){
    sessionStorage.clear();
    localStorage.clear();
    return this._httpClient.post<UserProfile>(`${this._baseUrl}/api/verify`,otp)
    //return of(otpResponse);
  }

  getTenant(){
    //return this._httpClient.get<Tenant>('https://api.test.kyc.store/user-manager/cmn/v1/tenants/security-context')
    return of ({
      "activatedBy": "string",
      "clientId": "string",
      "clientSecret": "string",
      "createdBy": "string",
      "createdDate": "yyyy-MM-dd HH:mm:ss",
      "dateTimeActivated": "2021-12-05T13:41:04.599Z",
      "dateTimeDeactivated": "2021-12-05T13:41:04.599Z",
      "deactivatedBy": "string",
      "email": "string",
      "enabled": true,
      "id": 0,
      "lastModifiedBy": "string",
      "lastModifiedDate": "yyyy-MM-dd HH:mm:ss",
      "name": "string",
      "phoneNumber": "string",
      "physicalAddress": "string",
      "postalAddress": "string",
      "reasonForDeactivation": "string",
      "tenantId": "string",
      "version": 0
    })
  }

  logout() {
    this.userData.setUserProfile(null);
    sessionStorage.clear();
    localStorage.clear();
    this.router.navigate(['auth/login']);
  }
}
