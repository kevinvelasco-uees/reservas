import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IdentificationService } from '../../Services/identification.service';
import {AreaService} from '../../Services/area.service'
import {PdfService} from '../../Services/pdf.service'
import { AreaComponent } from '../area/area.component'; 
import { HorariosComponent } from '../horarios/horarios.component';

import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import jsPDF from 'jspdf';




interface Pago {
  docfechas: string;
  venvaltot: number;
  estado: string;
}
interface Area {
  EMPRESA: string;
  arenombre: string;
  arecapacidad: number;
}

@Component({
  standalone: true,
  selector: 'app-identification',
  imports: [FormsModule,CommonModule,AreaComponent,HorariosComponent],
  
  templateUrl: './identification.component.html',
  styleUrl: './identification.component.css'
})

export class IdentificationComponent {
  dias_plazo: number = 15;
  cedula: string = '';
  codemp: string = '';
  cliid: number = 0;
  email: string = '';
  mostrarSoloAreas: boolean = false;


 

  pagos: Pago[] = [];
  areasDisponibles: any[] = [];
  horariosDisponibles: any[] = []
  
  constructor(private identificationService: IdentificationService,private areaService: AreaService, private pdfService: PdfService, private router: Router) {}

  consultar() {
    this.identificationService.consultByIdentification(this.cedula).subscribe({
      next: (data: any[]) => {
        this.codemp = data[0]?.CODEMP ?? '';//almaceno el codigo del conjunto habitacional para despues buscar las areas disponibles
        this.cliid = data[0]?.cliid ?? 0; //almaceno el codigo del cliente para despues hacer la reserva
        this.email = data[0]?.email ?? ''; //almaceno el email para una posterior notificacion
        this.pagos = data.map(item => ({
          docfechas: item.docfechas,
          venvaltot: item.venvaltot,
          estado: item.estado
        })).slice(0, 3);
      },
      error: (err) => console.error('Error al consultar:', err)
    });
    
  }
  getEstadoColor(pago: Pago): string {
    if (!pago.estado) return 'gray'; // color por defecto si estado no existe

  const estado = pago.estado.toLowerCase();

  if (estado === 'pagada') return 'green';

  const hoy = new Date();
  const partes = pago.docfechas.split('.');
  const fechaPago = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));

  const esMesActual =
    hoy.getFullYear() === fechaPago.getFullYear() &&
    hoy.getMonth() === fechaPago.getMonth();

    if (estado === 'pendiente' && esMesActual && hoy.getDate() <= this.dias_plazo) {
      return 'yellow';
    }
  return 'red';
  }

  canProceedToReserve(): boolean {
    const hoy = new Date();
  
    for (const pago of this.pagos) {
      if (!pago.estado || !pago.docfechas) continue;
  
      const estado = pago.estado.toLowerCase();
  
      // Convertir fecha "2025.04.01" a Date
      const [anio, mes, dia] = pago.docfechas.split('.').map(Number);
      const fechaPago = new Date(anio, mes - 1, dia);
  
      const esMesActual = hoy.getFullYear() === fechaPago.getFullYear() &&
                          hoy.getMonth() === fechaPago.getMonth();
  
      if (estado === 'pagado') {
        continue; // OK, está pagado
      }
  
      if (estado === 'pendiente') {
        // Si es del mes actual y estamos antes o igual al día 15, lo permitimos
        if (esMesActual && hoy.getDate() <= this.dias_plazo) {
          continue;
        }
  
        // Caso contrario, es una deuda vencida
        return false;
      }
    }
  
    return true; // No hay ninguna deuda vencida
  }
  loadAreasDisponibles() {
    this.mostrarSoloAreas = true;
    this.areaService.getAreasDisponibles(this.codemp).subscribe({
      next: (areas: any[]) => {
        this.areasDisponibles = areas.map(area => ({
          EMPRESA: area.EMPRESA,
          arenombre: area.arenombre,
          arecapacidad: area.arecapacidad,
          areid:area.areid
        }));
      },
      error: (err) => {
        console.error('Error al obtener áreas:', err);
      }
    });
  }
  procederReserva() {
    if (this.codemp) {
      this.loadAreasDisponibles();
    } else {
      console.warn('No se puede proceder: CODEMP no disponible');
    }
  }

  obtenerHorarios(areid: number) {
    this.areaService.getHorariosPorArea(areid).subscribe({
      next: (horarios) => {
        const ahora = new Date();
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0); // Solo fecha
  
        this.horariosDisponibles = horarios.filter((horario: any) => {
          const fechaHorario = new Date(horario.arehmfecha);
          fechaHorario.setHours(0, 0, 0, 0);
  
          if (fechaHorario > hoy) {
            return true; // Es en una fecha futura
          } else if (fechaHorario.getTime() === hoy.getTime()) {
            // Es hoy, verificar hora
            const [horas, minutos, segundos] = horario.arehmhorini.split(':').map(Number);
            const horaInicio = new Date();
            horaInicio.setHours(horas, minutos, segundos, 0);
  
            return ahora < horaInicio; // Solo incluir si aún no ha iniciado
          }
  
          return false; // Fecha pasada
        });
  
        this.areasDisponibles = [];
      },
      error: (err) => {
        console.error('Error al obtener horarios:', err);
      }
    });
  
  }
  realizarReserva(arehmid: number) {
    if (!this.cliid) {
      Swal.fire('Error', 'No se encontró el ID del cliente (cliid).', 'error');
      return;
    }
  
    this.areaService.reservarHorario(this.cliid, arehmid).subscribe({
      next: (response) => {
        const resultado = response[0]; // porque el backend responde con un array
        console.log(resultado)
        if (resultado.estado === 1) {
          Swal.fire({
            icon: 'success',
            title: 'Reserva exitosa',
            text: resultado.mensaje || 'La reserva se ha realizado correctamente.',
          }).then(() => {
            this.pdfService.generarComprobantePDF(this.cedula, resultado.mensaje,resultado.areanombre); // llamo al servicio para generar el pdf
            this.reiniciarApp(); // Llamada a una función que reinicia el estado
          });
        } else {
          Swal.fire({
            icon: 'warning',
            title: 'Reserva no válida',
            text: resultado.mensaje || 'La reserva no se pudo completar.'
          });
        }
      },
      error: (error) => {
        console.error('Error en la reserva:', error);
        Swal.fire('Error', 'Ocurrió un error al intentar realizar la reserva.', 'error');
      }
    });
  }
  reiniciarApp() {
    this.cedula = '';
    this.codemp = '';
    this.cliid = 0;
    this.email = '';
    this.mostrarSoloAreas = false;
    this.pagos = [];
    this.areasDisponibles = [];
    this.horariosDisponibles = [];
  }
  
  
  


}
