import { InjectionToken } from '@angular/core';

// token that hands the browsers localStorage to any component or service that asks for it..
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',
  factory: () => localStorage,
});

export class Storage {}
