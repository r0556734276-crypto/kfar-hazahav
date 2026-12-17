import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'compactNumber',
})
export class CompactNumberPipe implements PipeTransform {
  transform(nm: number): string {
    if (nm < 1000) {
      return nm.toString();
    }

    if (nm < 1_000_000) {
      return (nm / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
    }

    return (nm / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
}
