import { Component } from '@angular/core';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonModal,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import {  IonLoading } from '@ionic/angular/standalone';
import { IonRange } from '@ionic/angular/standalone';
import { IonSearchbar } from '@ionic/angular/standalone';
import { IonAvatar, IonChip, IonIcon, IonLabel } from '@ionic/angular/standalone';
import { IonInput, IonItem, IonList } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { close, closeCircle, pin } from 'ionicons/icons';
import {
  IonListHeader,
  IonSkeletonText,
  IonThumbnail,
} from '@ionic/angular/standalone';

import { musicalNotes } from 'ionicons/icons';
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  isModalOpen = false;
  public loaded = false;

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  constructor() {
    addIcons({ close, closeCircle, pin });
    addIcons({ musicalNotes });
  }

}
