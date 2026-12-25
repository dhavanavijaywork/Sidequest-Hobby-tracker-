import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration',
  standalone: true,
})
export class DurationPipe implements PipeTransform {
  transform(minutes: number | null | undefined, format: 'long' | 'short' = 'long'): string {
    if (minutes === null || minutes === undefined || Number.isNaN(minutes) || minutes <= 0) {
      return format === 'short' ? '0m' : '0 minutes';
    }

    const totalMinutes = Math.round(minutes);
    const hours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;

    if (format === 'short') {
      if (hours === 0) {
        return `${remainingMinutes}m`;
      }
      if (remainingMinutes === 0) {
        return `${hours}h`;
      }
      return `${hours}h ${remainingMinutes}m`;
    }

    const parts: string[] = [];
    if (hours > 0) {
      parts.push(hours === 1 ? '1 hour' : `${hours} hours`);
    }
    if (remainingMinutes > 0) {
      parts.push(remainingMinutes === 1 ? '1 minute' : `${remainingMinutes} minutes`);
    }

    return parts.join(' ');
  }
}
