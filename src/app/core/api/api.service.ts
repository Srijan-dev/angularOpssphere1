// The HttpService responsibilities

// It will:

// ✅ Wrap Angular's HttpClient
// ✅ Automatically prepend the base URL
// ✅ Support generic typing (<T>)
// ✅ Expose common methods:
// get()
// post()
// put()
// patch()
// delete()
// ✅ Be kept small and focused

import { Injectable, inject } from '@angular/core';
import {
  HttpClient,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_CONFIG } from './api.config';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private readonly http = inject(HttpClient);

  get<T>(
    endpoint: string,
    options?: {
      params?: HttpParams;
      headers?: HttpHeaders;
    }
  ): Observable<T> {
    return this.http.get<T>(
      `${API_CONFIG.BASE_URL}${endpoint}`,
      options
    );
  }

  post<T>(
    endpoint: string,
    body: unknown,
    options?: {
      headers?: HttpHeaders;
    }
  ): Observable<T> {
    return this.http.post<T>(
      `${API_CONFIG.BASE_URL}${endpoint}`,
      body,
      options
    );
  }

  put<T>(
    endpoint: string,
    body: unknown,
    options?: {
      headers?: HttpHeaders;
    }
  ): Observable<T> {
    return this.http.put<T>(
      `${API_CONFIG.BASE_URL}${endpoint}`,
      body,
      options
    );
  }

  patch<T>(
    endpoint: string,
    body: unknown,
    options?: {
      headers?: HttpHeaders;
    }
  ): Observable<T> {
    return this.http.patch<T>(
      `${API_CONFIG.BASE_URL}${endpoint}`,
      body,
      options
    );
  }

  delete<T>(
    endpoint: string,
    options?: {
      headers?: HttpHeaders;
    }
  ): Observable<T> {
    return this.http.delete<T>(
      `${API_CONFIG.BASE_URL}${endpoint}`,
      options
    );
  }
}