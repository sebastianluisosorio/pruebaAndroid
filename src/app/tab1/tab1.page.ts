import { Component } from '@angular/core';
import { IonDatetime } from '@ionic/angular/standalone';
import { IonRadio, IonRadioGroup } from '@ionic/angular/standalone';
import { IonRange } from '@ionic/angular/standalone';
import { IonToggle } from '@ionic/angular/standalone';
import { IonAlert, IonButton } from '@ionic/angular/standalone';
import { IonBreadcrumb, IonBreadcrumbs } from '@ionic/angular/standalone';
import { IonCheckbox } from '@ionic/angular/standalone';
import { IonAvatar, IonChip, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { IonInput, IonItem, IonList } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { close, closeCircle, pin } from 'ionicons/icons';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,

})
export class Tab1Page {
  alertButtons = ['Aceptar'];

  constructor() {
    addIcons({ close, closeCircle, pin });

  }
  isModalOpen = false;

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

}
