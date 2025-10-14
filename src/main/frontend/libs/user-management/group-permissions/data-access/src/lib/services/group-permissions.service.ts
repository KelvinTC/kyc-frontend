import { Injectable } from '@angular/core';
import {
  UserManagementApiService,
  Page,
} from '@kyc/shared/data-access';
import { GroupPermissionsEntity } from '../+state/group-permissions.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class GroupPermissionsService {
  constructor(private apiService: UserManagementApiService) {}

  getPaginatedGroupPermissions(groupId: string | number, filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<GroupPermissionsEntity>>(
      `/cmn/v1/group/${groupId}/permissions`,
      httpParams
    );
  }

  createGroupPermissions(groupId: string, permissionIds: string | number[]) {
    return this.apiService.post<GroupPermissionsEntity[]>(
      `/cmn/v1/group-permissions/bulk`,
      permissionIds,
      new HttpParams().set('groupId', groupId)
    );
  }

  // getGroupPermissions(groupId: string | number) {
  //   return this.apiService.get<GroupPermissionsEntity[]>(
  //     `/cmn/v1/group/${groupId}/permissions`
  //   );
  // }

  deleteGroupPermissions(groupPermissionIds: string | number[]) {
    return this.apiService.patch(
      `/cmn/v1/group-permissions/revoke-bulk`,
      groupPermissionIds
    );
  }

  getAllGroupPermissions(groupId: string | number) {
    return this.apiService.get<GroupPermissionsEntity[]>(
      `/cmn/v1/group/${groupId}/permissions/all`
    );
  }

  getAdminUnassignedGroupPermissions(userId: string) {
    return this.apiService.get<GroupPermissionsEntity[]>(
      `/admin/v1/group-permissions/unassigned/${userId}`,
      new HttpParams().set('userId', userId)
    );
  }

  getClientUnassignedGroupPermissions(userId: string) {
    return this.apiService.get<GroupPermissionsEntity[]>(
      `/client/v1/group-permissions/unassigned/${userId}/client`,
      new HttpParams().set('userId', userId)
    );
  }

}
