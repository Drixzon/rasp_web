import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Property } from '../moldels/property.model';

const KEY = 'properties';

@Injectable({ providedIn: 'root' })
export class PropertiesService {
  async getAll(): Promise<Property[]> {
    const { value } = await Preferences.get({ key: KEY });
    return value ? (JSON.parse(value) as Property[]) : [];
  }

  async save(property: Property): Promise<void> {
    const items = await this.getAll();
    items.unshift(property); // newest first
    await Preferences.set({ key: KEY, value: JSON.stringify(items) });
  }

  async deleteById(id: string): Promise<void> {
    const items = await this.getAll();
    const next = items.filter((p) => p.id !== id);
    await Preferences.set({ key: KEY, value: JSON.stringify(next) });
  }

  async clear(): Promise<void> {
    await Preferences.remove({ key: KEY });
  }
}