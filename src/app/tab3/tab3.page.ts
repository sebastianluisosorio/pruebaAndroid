import { Component } from '@angular/core';
import { IonDatetime } from '@ionic/angular/standalone';
import { IonButton, IonLoading } from '@ionic/angular/standalone';
import { IonRadio, IonRadioGroup } from '@ionic/angular/standalone';
import { IonSearchbar } from '@ionic/angular/standalone';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { IonCheckbox } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  isModalOpen = false;

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  constructor() {}

}
