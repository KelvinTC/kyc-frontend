import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import {
  GroupsEntity,
  GroupsFacade,
} from '@kyc/user-management/groups/data-access';

@Component({
  selector: 'kyc-update-group',
  templateUrl: './update-group.component.html',
  styleUrls: ['./update-group.component.scss']
})
export class UpdateGroupComponent implements OnInit {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedGroup: GroupsEntity;

  constructor(public groupsFacade: GroupsFacade) {}

  ngOnInit(): void {
    this.groupsFacade.getAllGroups();
  }

  onSubmit(group: GroupsEntity) {
    this.groupsFacade.updateGroup(group);
    this.groupsFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

}
