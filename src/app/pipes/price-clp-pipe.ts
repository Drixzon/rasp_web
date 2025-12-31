import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priceClp',
  standalone: true,
})
export class PriceClpPipe implements PipeTransform {
  transform(value: number | string | null | undefined): string {
    const n = Number(value ?? 0);
    const safe = Number.isFinite(n) ? n : 0;

    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0,
    }).format(safe);
  }
}
