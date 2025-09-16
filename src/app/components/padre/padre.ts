import { Component } from '@angular/core';
import { Tarea } from '../../models/tarea.model';

@Component({
  selector: 'app-padre',
  templateUrl: './padre.html',
  styleUrls: ['./padre.scss']
})
export class PadreComponent {
  nuevaTarea: string = '';
  tarea: Tarea | null = null;

  agregarTarea() {
    if (this.nuevaTarea.trim()) {
      this.tarea = new Tarea(this.nuevaTarea);
      this.nuevaTarea = '';
    }
  }

  marcarComoCompletada() {
    if (this.tarea) {
      this.tarea.completar();
    }
  }
}
