import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarea } from '../../models/tarea.model';

@Component({
  selector: 'app-hijo',
  templateUrl: './hijo.html',
  styleUrls: ['./hijo.scss']
})
export class HijoComponent {
  @Input() tarea!: Tarea;
  @Output() tareaCompletada = new EventEmitter<void>();

  completar() {
    this.tareaCompletada.emit();
  }
}
