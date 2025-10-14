import { Injectable } from '@angular/core';
import {
  CreateUserContext,
  UsersEntity,
} from '../+state/users.models';
import {
  Page,
  RegistryApiService,
} from '@kyc/shared/data-access';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private apiService: RegistryApiService) {}


  createUser(user: CreateUserContext){
    return this.apiService.post<UsersEntity>(`/api/admin/register`,user)
  }

  updateUser(userDetails: UsersEntity, userId: string | number){
    return this.apiService.put<UsersEntity>(
      `/api/admin/user/${userId}`,
      userDetails
      );
  }


  deRegisterUser(userId: string){
    return this.apiService.delete(`/api/admin/de-register/${userId}`)
  }

  getPaginatedUsers(filters?: any){
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<UsersEntity>>(
      `/api/admin/users`,
      httpParams
    );
  }

  getAllUsers(){
    return this.apiService.get<UsersEntity[]>(
      `/api/admin/users`
    );
  }

  getMyAccount(){
    return this.apiService.get<UsersEntity>(
      `/api/admin/account`
    );
  }



}
