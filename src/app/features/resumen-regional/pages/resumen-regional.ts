import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumenRegionalService } from '../../../core/services/resumen-regional.service';
import { ResumenRegional } from '../../../core/models/resumen-regional.model';

@Component({
  selector: 'resumen-regional',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './resumen-regional.html'
})
export class ResumenRegionalComponent implements OnInit {
  resumen: ResumenRegional[] = [];
  totalComisionNueva = 0 ;
  totalPenalizacion = 0 ;

  constructor(private resumenRegionalService: ResumenRegionalService) {}

  ngOnInit(): void {
    this.resumenRegionalService.getResumen().subscribe({
      next: (data) => {
        this.resumen = data;
        this.totalComisionNueva = this.resumen.reduce((acc, item) => acc + (item.comisionNueva || 0), 0);
        console.log(this.totalComisionNueva);
        
        this.totalPenalizacion = this.resumen.reduce((acc, item) => acc + (item.penalizacion || 0), 0);
        console.log(this.totalPenalizacion);

      },
      error: (err) => console.error('Error al cargar resumen', err)
    });
  }
}