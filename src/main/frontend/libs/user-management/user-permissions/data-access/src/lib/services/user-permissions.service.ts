import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { UserPermissionsEntity } from '../+state/user-permissions.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UserPermissionsService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedUserPermissions(userId: string | number, filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<UserPermissionsEntity>>(
      `/cmn/v1/user/${userId}/permissions`,
      httpParams
    );
  }

  createUserPermissions(userId: string, permissionIds: string | number[]) {
    return this.apiService.post<UserPermissionsEntity[]>(
      `/cmn/v1/user-permissions/bulk`,
      permissionIds,
      new HttpParams().set('userId', userId)
    );
  }

  getUserPermissions(userId: string | number) {
    return this.apiService.get<UserPermissionsEntity[]>(
      `/cmn/v1/user/${userId}/permissions`
    );
  }

  deleteUserPermissions(userPermissionIds: number[]) {
    return this.apiService.patch(
      `/cmn/v1/user-permissions/revoke-bulk`,
      userPermissionIds
    );
  }

  getAllUserPermissions(userId: string | number) {
    return this.apiService.get<UserPermissionsEntity[]>(
      `/cmn/v1/user/${userId}/permissions/all`
    );
  }

  getAdminUnassignedUserPermissions(userId: string) {
    return this.apiService.get<UserPermissionsEntity[]>(
      `/admin/v1/user-permissions/unassigned/${userId}`,
      new HttpParams().set('userId', userId)
    );
  }

  getClientUnassignedUserPermissions(userId: string) {
    return this.apiService.get<UserPermissionsEntity[]>(
      `/client/v1/user-permissions/unassigned/${userId}/client`,
      new HttpParams().set('userId', userId)
    );
  }


}
