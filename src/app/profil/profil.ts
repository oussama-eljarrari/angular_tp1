import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  imports: [],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class ProfilComponent {
  nom: string = "EL JARRARI";
  prenom: string = "Oussama";
  email: string="oussamaeljarrari631@gmail.com";
  niveau: string="etudiant";


}
