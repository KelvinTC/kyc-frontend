import { Injectable, Inject } from '@angular/core';
import { ApiService } from './api.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserManagementApiService extends ApiService {
  constructor(http: HttpClient, @Inject('BaseUrl') baseUrl: string) {
    super(http);
    this.server = `${baseUrl}/user-manager`;
  }
}
