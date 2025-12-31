import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone';

import { Capacitor } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import { PropertiesService } from '../../services/properties.service';
import { Property } from '../../moldels/property.model';

@Component({
  selector: 'app-property-create',
  templateUrl: './property-create.page.html',
  styleUrls: ['./property-create.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonButton,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
  ],
})
export class PropertyCreatePage {
  title = '';
  description = '';
  price: number | null = null;
  type = '';
  imageDataUrl: string | null = null;

  constructor(private service: PropertiesService, private router: Router) {}

  // ✅ Ionic lifecycle: se ejecuta cada vez que entras a la pantalla
  ionViewWillEnter() {
    this.resetFormState();
  }

  private resetFormState() {
    this.title = '';
    this.description = '';
    this.price = null;
    this.type = '';
    this.imageDataUrl = null;
  }

  back() {
    this.router.navigateByUrl('/properties-list');
  }

  async takePhotoOrPick(fileInput: HTMLInputElement) {
    if (Capacitor.isNativePlatform()) {
      await this.takePhotoNative();
      return;
    }
    fileInput.click();
  }

  private async takePhotoNative() {
    try {
      const photo = await Camera.getPhoto({
        quality: 70,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
        promptLabelHeader: 'Foto de la propiedad',
        promptLabelPhoto: 'Tomar foto',
        promptLabelPicture: 'Elegir desde galería',
      });

      this.imageDataUrl = photo.dataUrl ?? null;
    } catch (err) {
      console.error('Camera error:', err);
      alert('No se pudo abrir la cámara.');
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imageDataUrl = String(reader.result);
    };
    reader.readAsDataURL(file);

    input.value = '';
  }

  async save(f: NgForm) {
    if (!f.valid) return;

    if (!this.imageDataUrl) {
      alert('Debes capturar una fotografía.');
      return;
    }

    const property: Property = {
      id: crypto.randomUUID(),
      title: this.title.trim(),
      description: this.description.trim(),
      price: Number(this.price),
      type: this.type,
      imageDataUrl: this.imageDataUrl ?? undefined,
      createdAt: Date.now(),
    };

    await this.service.save(property);

    // Limpieza extra (opcional) antes de salir
    this.resetFormState();

    this.router.navigateByUrl('/properties-list');
  }
}