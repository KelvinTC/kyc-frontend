import { Component, Output, EventEmitter } from '@angular/core';
import {
  GroupsEntity,
  GroupsFacade,
} from '@kyc/user-management/groups/data-access';

@Component({
  selector: 'kyc-create-group',
  templateUrl: './create-group.component.html',
  styleUrls: ['./create-group.component.scss']
})
export class CreateGroupComponent {
  @Output() closeModal = new EventEmitter<boolean>();

  constructor(public groupsFacade: GroupsFacade) {}

  onSubmit(group: GroupsEntity) {
    this.groupsFacade.createNewGroup(group);
    this.groupsFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

}
