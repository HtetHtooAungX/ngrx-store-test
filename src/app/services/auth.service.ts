import { Injectable } from '@angular/core';
import { LoginDto } from '../ds/loginDto.ds';
import { HttpClient } from '@angular/common/http';
import { AuthInfo } from '../ds/authInfo.ds';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

	private readonly URL = "http://localhost:8080/api/auth";

  constructor(private httpClient: HttpClient) { }

  login(loginDto : LoginDto): Observable<AuthInfo> {
    return this.httpClient.post<AuthInfo>(`${this.URL}/login`, loginDto)
  }

  logOut(authInfo : AuthInfo) {
    return this.httpClient.post(`${this.URL}/logout`,authInfo, { observe: 'response' })
  }
}
