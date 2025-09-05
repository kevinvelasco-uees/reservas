import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-area',
  imports: [CommonModule],
  templateUrl: './area.component.html',
  styleUrl: './area.component.css'
})
export class AreaComponent {
  @Input() areas: any[] = [];
  @Output() areaSeleccionada = new EventEmitter<number>();

  // Método para manejar el clic y emitir el área seleccionada
  seleccionarArea(area: any) {
    this.areaSeleccionada.emit(area.areid);
  }
}
