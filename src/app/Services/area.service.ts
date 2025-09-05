import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AreaService {
  // BFF en Heroku (HTTPS)
  private readonly baseUrl = 'https://proxybff-e89e33c8772d.herokuapp.com/api';

  constructor(private http: HttpClient) {}

  getAreasDisponibles(codemp: string): Observable<any> {
    const params = new HttpParams().set('CODEMP', codemp);
    return this.http.get(`${this.baseUrl}/areas`, { params });
  }

  getHorariosPorArea(areid: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/areas/${areid}/horarios`);
  }

  reservarHorario(cliid: number, arehmid: number): Observable<any> {
    const params = new HttpParams()
      .set('cliid', String(cliid))
      .set('arehmid', String(arehmid));
    return this.http.post(`${this.baseUrl}/reservas`, null, { params });
  }
}
