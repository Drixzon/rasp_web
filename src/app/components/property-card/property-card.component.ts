import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons,
  IonImg,
  IonChip,
} from '@ionic/angular/standalone';

import { Property } from '../../moldels/property.model';
import { PriceClpPipe } from '../../pipes/price-clp-pipe';
@Component({
  selector: 'app-property-card',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    IonImg,
    IonChip,
    PriceClpPipe,
  ],
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.scss'],
})
export class PropertyCardComponent {
  @Input({ required: true }) property!: Property;
  @Output() delete = new EventEmitter<Property>();
}
