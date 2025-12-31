import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
} from '@ionic/angular/standalone';
import { ModalController } from '@ionic/angular';

import { PropertyCardComponent } from '../../components/property-card/property-card.component';
import { ConfirmDeleteModalComponent } from '../../components/confirm-delete-modal/confirm-delete-modal.component';
import { Property } from '../../moldels/property.model';
import { PropertiesService } from '../../services/properties.service';

@Component({
  selector: 'app-properties-list',
  templateUrl: './properties-list.page.html',
  styleUrls: ['./properties-list.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    CommonModule,
    FormsModule,
    PropertyCardComponent,
  ],
})
export class PropertiesListPage {
  items: Property[] = [];

  constructor(
    private router: Router,
    private service: PropertiesService,
    private modalCtrl: ModalController
  ) {}

  async ionViewWillEnter() {
    this.items = await this.service.getAll();
  }

  goCreate() {
    this.router.navigateByUrl('/property-create');
  }

  async confirmDelete(p: Property) {
    const modal = await this.modalCtrl.create({
      component: ConfirmDeleteModalComponent,
      componentProps: { title: p.title },
    });

    await modal.present();
    const { role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      await this.service.deleteById(p.id);
      this.items = await this.service.getAll();
    }
  }
}
