import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class IdentificationService {
  // BFF en Heroku (HTTPS)
  private readonly baseUrl = 'https://proxybff-e89e33c8772d.herokuapp.com/api';

  constructor(private http: HttpClient) {}

  consultByIdentification(identification: string): Observable<any> {
    const params = new HttpParams().set('ci_cli', identification);
    return this.http.get(`${this.baseUrl}/cxc`, { params });
  }
}


