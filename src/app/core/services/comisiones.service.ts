import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ResumenRegional } from '../models/resumen-regional.model';
import { DetalleGestor } from '../models/detalle-gestor.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ComisionesService {
  private baseUrl = 'http://localhost:8080/api/comisiones';

  constructor(private http: HttpClient) {}

  getResumen(): Observable<ResumenRegional[]> {
    return this.http.get<ResumenRegional[]>(`${this.baseUrl}/resumen`);
  }

  getDetalle(): Observable<DetalleGestor[]> {
    return this.http.get<DetalleGestor[]>(`${this.baseUrl}/detalle`);
  }
}