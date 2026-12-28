import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(arr: any[] | null, searchTerm: string): any[] {
  if (!arr) return [];

  const term = searchTerm?.trim().toLowerCase();
  if (!term) return arr;

  return arr.filter(item =>
    [item.fullName,item.clientName,item.mobileNumber, item.nationalId, item.onboardingStatus]
      .some(value => String(value ?? '').toLowerCase().includes(term.toLowerCase()))
  );
}
}
