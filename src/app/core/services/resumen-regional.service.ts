import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResumenRegional } from '../models/resumen-regional.model';
import { DetalleGestor } from '../models/detalle-gestor.model';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environments';

@Injectable({ providedIn: 'root' })
export class ResumenRegionalService {
  private baseUrl = environment.apiUrl

  constructor(private http: HttpClient) {}

  getResumen(): Observable<ResumenRegional[]> {
    return this.http.get<ResumenRegional[]>(`${this.baseUrl}/listaAdelanto`);
  }

  /*getDetalle(): Observable<DetalleGestor[]> {
    return this.http.get<DetalleGestor[]>(`${this.baseUrl}/detalle`);
  }*/
}