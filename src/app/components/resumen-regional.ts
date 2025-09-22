import { Component, OnInit } from '@angular/core';
import { ComisionesService } from '../core/services/comisiones.service';
import { ResumenRegional } from '../core/models/resumen-regional.model';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'resumen-regional',
  standalone: true,
  imports: [CommonModule, HttpClientModule], 
  templateUrl: './resumen-regional.html'
})
export class ResumenRegionalComponent implements OnInit {
  resumen: ResumenRegional[] = [];

  constructor(private comisionesService: ComisionesService) {}

  ngOnInit(): void {
    this.comisionesService.getResumen().subscribe({
      next: (data) => this.resumen = data,
      error: (err) => console.error('Error al cargar resumen', err)
    });
  }
}