# Taller Angular - Bindings

Este proyecto implementa un ejemplo de **bindings en Angular** usando **POO** y comunicación entre componentes padre e hijo.

## Estructura

- **PadreComponent**: Contiene un input para escribir la tarea, muestra el estado y envía la tarea al hijo.
- **HijoComponent**: Recibe la tarea como `@Input` y emite un evento con `@Output` cuando se completa.
- **Tarea (modelo POO)**: Clase que define la estructura y métodos de una tarea.

## Requisitos previos

- Node.js y Angular CLI instalados.

## Instalación

```bash
npm install
```

## Ejecución

```bash
ng serve -o
```

Esto abrirá la app en [http://localhost:4200](http://localhost:4200).

## Flujo

1. Escribe una tarea en el campo de texto.  
2. Haz clic en **Agregar tarea**.  
3. Se muestra como **Tarea pendiente**.  
4. Desde el componente hijo, al pulsar **Completar**, cambia a **Tarea completada**.  


