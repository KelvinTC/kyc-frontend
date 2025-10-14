import { Injectable } from '@angular/core';
import {
  RegistryApiService,
  Page,
} from '@kyc/shared/data-access';
import { GroupsEntity } from '../+state/groups.models';
import { HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GroupsService {

  constructor(private apiService: RegistryApiService) {}

  getPaginatedGroups(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<GroupsEntity>>(
      `/admin/v1/groups`,
      httpParams
    );
  }

  createGroup(groupDetails: GroupsEntity) {
    return this.apiService.post<GroupsEntity>(`/admin/v1/groups`, groupDetails);
  }

  updateGroup(groupDetails: GroupsEntity) {
    return this.apiService.put<GroupsEntity>(
      `/admin/v1/groups/${groupDetails.id}`,
      groupDetails
    );
  }

  deleteGroup(groupId: string | number) {
    return this.apiService.delete(`/admin/v1/groups/${groupId}`);
  }

  getAllGroups() {
    return this.apiService.get<GroupsEntity[]>(`/admin/v1/groups/all`);
  }

  getClientGroupsPaginated(filters?: any) {
    const httpParams = new HttpParams({ fromObject: filters });
    return this.apiService.get<Page<GroupsEntity>>(
      `/client/v1/groups`,
      httpParams
    );
  }

  getAllClientGroups() {
    return this.apiService.get<GroupsEntity[]>(`/client/v1/groups/all`);
  }

  createClientGroup(groupDetails: GroupsEntity) {
    return this.apiService.post<GroupsEntity>(`/client/v1/groups`, groupDetails);
  }

  updateClientGroup(groupDetails: GroupsEntity) {
    return this.apiService.put<GroupsEntity>(
      `/client/v1/roups/${groupDetails.id}`,
      groupDetails
    );
  }

  deleteClientGroup(groupId: string | number) {
    return this.apiService.delete(`/client/v1/groups/${groupId}`);
  }

}
