import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SalutationComponent } from './salutation/salutation';
import { ProfilComponent } from './profil/profil';
@Component({
  selector: 'app-root',
  imports: [SalutationComponent, ProfilComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  titre = "Mon Application Angular 20";
  description = "Ma premiere application Angular ";
  annee = 2026;
  version = "Angular v20";

  prenom: String = "oussama";
  noteMax: number = 20;
  estEtudiant: boolean = true;
  

}
