import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { ResumenRegionalComponent } from './features/resumen-regional/pages/resumen-regional';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumenRegionalComponent],
  templateUrl: './app.html',
})
export class App implements OnInit {
  
  protected readonly title = signal('comisiones-app');
  
  ngOnInit(): void {
    initFlowbite();
  }
}

