import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  private get isAvailable(): boolean {
    try {
      return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
    } catch {
      return false;
    }
  }

  getItem<T>(key: string): T | null {
    if (!this.isAvailable) {
      return null;
    }

    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return null;
      }
      return JSON.parse(raw) as T;
    } catch {
      // Safely ignore corrupt or unparseable stored data
      return null;
    }
  }

  setItem<T>(key: string, value: T): boolean {
    if (!this.isAvailable) {
      return false;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  removeItem(key: string): void {
    if (!this.isAvailable) {
      return;
    }

    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage access errors
    }
  }
}
