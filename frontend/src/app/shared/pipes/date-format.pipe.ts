import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateFormat', standalone: true })
export class DateFormatPipe implements PipeTransform {
  transform(value: string | Date | null, format = 'dd/MM/yyyy'): string {
    if (!value) return '';
    const date = new Date(value);
    return date.toLocaleDateString('en-IN');
  }
}
