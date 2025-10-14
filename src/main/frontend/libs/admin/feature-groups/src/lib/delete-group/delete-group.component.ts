import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
} from '@angular/core';
import { GroupsEntity, GroupsFacade } from '@kyc/user-management/groups/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-delete-group',
  templateUrl: './delete-group.component.html',
  styleUrls: ['./delete-group.component.scss']
})
export class DeleteGroupComponent implements OnDestroy {
  @Output() closeModal = new EventEmitter<boolean>();
  @Input() selectedGroup: GroupsEntity;

  public loadedGroupSubscription = new Subscription();

  constructor(public groupsFacade: GroupsFacade) {}

  onSubmit() {
    this.groupsFacade.deleteGroup(this.selectedGroup.id);
    this.loadedGroupSubscription = this.groupsFacade.loaded$.subscribe(
      (res) => {
        return res ? this.closeModal.emit(true) : null;
      }
    );
  }

  ngOnDestroy() {
    this.loadedGroupSubscription.unsubscribe();
  }

}
