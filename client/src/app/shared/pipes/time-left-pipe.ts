import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeLeft',
})
export class TimeLeftPipe implements PipeTransform {
  transform(ms: number | null | undefined): string {
    const s = Math.max(0, Math.ceil((ms ?? 0) / 1000));

    if (s >= 60) {
      const minutes = Math.floor(s / 60);
      const seconds = String(s % 60).padStart(2, '0');
      return `${minutes}:${seconds} דק׳`;
    }

    return `${s} שנ׳`;
  }
}
