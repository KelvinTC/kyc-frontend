import { Injectable, Inject } from '@angular/core';
import { ApiService } from './api.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AccountsApiService extends ApiService {
  constructor(http: HttpClient, @Inject('BaseUrl') baseUrl: string) {
    super(http);
    this.server = `${baseUrl}/inventory-management`;
  }
}
