import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupFormComponent } from './group-form/group-form.component';
import { GroupsListUiComponent } from './groups-list-ui/groups-list-ui.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ClarityModule } from '@clr/angular';

@NgModule({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, ClarityModule],
  declarations: [GroupFormComponent, GroupsListUiComponent],
  exports: [GroupFormComponent, GroupsListUiComponent],
})
export class UserManagementGroupsUiModule {}
