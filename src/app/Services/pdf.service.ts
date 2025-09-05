import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';

@Injectable({
  providedIn: 'root',
})
export class PdfService {

  generarComprobantePDF(cedula: string, mensaje: string, areanombre: string): void {
    const doc = new jsPDF();

    // Título centrado
    doc.setFontSize(20);
    doc.setTextColor(40, 40, 40);
    doc.text('COMPROBANTE DE RESERVA', doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });

    // Línea divisoria
    doc.setDrawColor(100);
    doc.line(20, 25, doc.internal.pageSize.getWidth() - 20, 25);

    // Caja de datos
    doc.setFillColor(240, 240, 240);
    doc.roundedRect(15, 35, doc.internal.pageSize.getWidth() - 30, 60, 5, 5, 'F');

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Cédula del Cliente:`, 25, 50);
    doc.setFont('helvetica', 'bold');
    doc.text(`${cedula}`, 70, 50);

    doc.setFont('helvetica', 'normal');
    doc.text(`Mensaje del sistema:`, 25, 60);
    doc.setFont('helvetica', 'bold');
    doc.text(`${mensaje}`, 70, 60);

    doc.setFont('helvetica', 'normal');
    doc.text(`Fecha y hora:`, 25, 70);
    doc.setFont('helvetica', 'bold');
    doc.text(`${new Date().toLocaleString()}`, 70, 70);

    doc.setFont('helvetica', 'normal');
    doc.text(`Área reservada:`, 25, 80);
    doc.setFont('helvetica', 'bold');
    doc.text(`${areanombre}`, 70, 80);

    // Línea final
    doc.setDrawColor(100);
    doc.line(20, 105, doc.internal.pageSize.getWidth() - 20, 105);

    // Pie de página
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Gracias por utilizar TuTurno By NIGISU.', doc.internal.pageSize.getWidth() / 2, 115, { align: 'center' });

    // Guardar PDF
    doc.save(`comprobante_reserva_${cedula}.pdf`);
  }
}
