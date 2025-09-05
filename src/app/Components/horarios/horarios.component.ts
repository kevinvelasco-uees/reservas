import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-horarios',
  imports: [CommonModule],
  templateUrl: './horarios.component.html',
  styleUrl: './horarios.component.css'
})
export class HorariosComponent {
  @Input() horarios: any[] = [];
  @Output() horarioSeleccionado = new EventEmitter<number>();

  formatearFecha(fecha: string): string {
    // Convierte "2025-04-26 00:00:00.000" a algo como "26 de abril de 2025"
    const partes = fecha.split(' ')[0].split('-');
    const anio = partes[0];
    const mes = this.nombreMes(parseInt(partes[1], 10));
    const dia = partes[2];
    return `${dia} de ${mes} de ${anio}`;
  }

  formatearHora(hora: string): string {
    // Convierte "08:00:00.000" a "08:00 AM"
    const partes = hora.split(':');
    let h = parseInt(partes[0], 10);
    const m = partes[1];
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12; // Convierte 0 a 12
    return `${this.pad(h)}:${m} ${ampm}`;
  }

  pad(n: number): string {
    return n < 10 ? '0' + n : '' + n;
  }

  nombreMes(mes: number): string {
    const nombres = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
      'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ];
    return nombres[mes - 1];
  }
  reservarHorario(arehmid: number) {
    this.horarioSeleccionado.emit(arehmid);
  }

}