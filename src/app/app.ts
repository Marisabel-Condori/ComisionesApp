import { Component, OnInit, signal } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { TableContainerComponent } from "./component/table-container/table-container.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [TableContainerComponent]
})
export class App implements OnInit {
  
  protected readonly title = signal('comisiones-app');
  
  ngOnInit(): void {
    initFlowbite();
  }
}

