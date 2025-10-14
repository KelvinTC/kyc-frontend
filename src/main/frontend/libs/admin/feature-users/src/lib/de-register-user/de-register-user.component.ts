import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { UsersEntity, UsersFacade } from '@kyc/user-management/users/data-access';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kyc-de-register-user',
  templateUrl: './de-register-user.component.html',
  styleUrls: ['./de-register-user.component.scss']
})
export class DeRegisterUserComponent implements OnDestroy {
  @Input() user!: UsersEntity;
  @Output() closeModal = new EventEmitter<boolean>();
  public loadedSubscription = new Subscription();

  constructor(
    public usersFacade: UsersFacade,

  ) {}

  onSubmit() {
    this.usersFacade.deRegisterUser(this.user.email);
    this.loadedSubscription = this.usersFacade.loaded$.subscribe((res) =>
      res ? this.closeModal.emit(true) : null
    );
  }

  ngOnDestroy(): void {
    this.loadedSubscription.unsubscribe();
  }
}