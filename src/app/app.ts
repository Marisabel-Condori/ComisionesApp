import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { ResumenRegionalComponent } from './components/resumen-regional';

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

