import { Injectable } from '@angular/core';
import { PermissionsEntity } from '../+state/permissions.models';
import {
  Page,
  RegistryApiService,
} from '@kyc/shared/data-access';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PermissionsService {
  constructor(private apiService: RegistryApiService) {}

  getPaginatedPermissions(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<PermissionsEntity>>(
      `/admin/v1/permissions`,
      httpParams
    );
  }

  // getPermission(permissionId: string | number) {
  //   return this.apiService.get<PermissionsEntity>(
  //     `/v1/permissions/${permissionId}`
  //   );
  // }

  updatePermission(permissionId: string,permissionDetails: PermissionsEntity) {
    return this.apiService.put<PermissionsEntity>(
      `/admin/v1/permissions/${permissionId}`,
      permissionDetails
    );
  }

  getAllPermissions() {
    return this.apiService.get<PermissionsEntity[]>(`/admin/v1/permissions/all`);
  }


  getAllClientAccessiblePermissions() {
    return this.apiService.get<PermissionsEntity[]>(
      `/client/v1/permissions/client-accessible`
    );
  }


}
