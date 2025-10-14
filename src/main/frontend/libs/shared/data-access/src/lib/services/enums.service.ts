import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { RegistryApiService } from '../api';

@Injectable({
  providedIn: 'root',
})
export class EnumsService {
  constructor(private apiService: RegistryApiService) {}

  getRolesList() {
    return this.apiService.get(`/api/admin/roles`);
  }
  getCountryList() {
    return this.apiService.get(`/api/wc/country`);
  }

  getWorldCheckGenders() {
    //return this.apiService.get(`v1/world-check/genders`);
    return of(['MALE', 'FEMALE']);
  }

  getWorldCheckToolkit() {
    return this.apiService.get('/api/wc/toolkit');

  }
}
