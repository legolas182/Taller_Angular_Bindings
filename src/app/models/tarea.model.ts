export class Tarea {
  nombre: string;
  completada: boolean;

  constructor(nombre: string) {
    this.nombre = nombre;
    this.completada = false;
  }

  completar() {
    this.completada = true;
  }

  estadoTexto(): string {
    return this.completada ? 'Tarea completada' : 'Tarea pendiente';
  }
}
