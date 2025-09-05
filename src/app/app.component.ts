import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import  { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router'; // ✅ Importa esto

@Component({
  selector: 'app-root',
    standalone: true,
    imports: [RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Reservas';
}
