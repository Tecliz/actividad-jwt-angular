import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { LoginRequest } from '../models/login-request.model';
import { LoginResponse } from '../models/login-response.model';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  private api = 'https://dummyjson.com/auth';
  private tokenKey = 'accessToken';

  constructor(private http: HttpClient) { }

  login(credentials: LoginRequest) {
    return this.http.post<LoginResponse>(`${this.api}/login`, credentials)
      .pipe(
        tap(response => {
          localStorage.setItem(this.tokenKey, response.accessToken);
        })
      );
  }

  getToken() {
    return localStorage.getItem(this.tokenKey);
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

}