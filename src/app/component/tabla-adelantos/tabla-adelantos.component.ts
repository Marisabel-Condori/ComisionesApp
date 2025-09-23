import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ResumenRegional } from '../../core/models/resumen-regional.model';

@Component({
  selector: 'app-tabla-adelantos',
  imports: [HttpClientModule],
  templateUrl: './tabla-adelantos.component.html',
})
export class TablaAdelantosComponent implements OnInit{

  adelantos: ResumenRegional[] = [];
  sumComisionNueva: number = 0;
  sumPenalizacion: number = 0;

  constructor(private http: HttpClient) {
    
  }

  ngOnInit(): void {
    const url = 'http://localhost:8080/listaAdelanto'; // URL de tu API
    
    // El método .get<T>() te ayuda a tipar los datos recibidos
    this.http.get<ResumenRegional[]>(url).subscribe({
      next: (data) => {
        this.adelantos = data; // Asigna los datos a la variable 'productos'
        console.log('Datos recibidos:', data);

        this.sumComisionNueva = data.map(x => x.comisionNueva)
        .reduce((sum, current) => sum + current, 0);

        this.sumPenalizacion = data.map(x => x.penalizacion)
        .reduce((sum, current) => sum + current, 0);
      },
      error: (error) => {
        console.error('Error al obtener los datos:', error);
      }
    });
  }
}
