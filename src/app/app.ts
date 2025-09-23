import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
<<<<<<< HEAD
import { ResumenRegionalComponent } from './features/resumen-regional/pages/resumen-regional';
=======
import { TableContainerComponent } from "./component/table-container/table-container.component";
>>>>>>> b8e2f83bba774e7f3fb08aee239e8e17d0100313

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumenRegionalComponent],
  templateUrl: './app.html',
<<<<<<< HEAD
=======
  styleUrl: './app.css',
  imports: [TableContainerComponent]
>>>>>>> b8e2f83bba774e7f3fb08aee239e8e17d0100313
})
export class App implements OnInit {
  
  protected readonly title = signal('comisiones-app');
  
  ngOnInit(): void {
    initFlowbite();
  }
}

