import { Component } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  mot_de_passe = '';

  constructor(private api: ApiService, private router: Router) {}

  seConnecter() {
    const data = {
      email: this.email,
      mot_de_passe: this.mot_de_passe
    };

    this.api.login(data).subscribe(res => {
      if (res.status === 'success') {
        if (res.role === 'admin') {
          this.router.navigate(['/admin']);
        } else if (res.role === 'employe') {
          this.router.navigate(['/employe']);
        }
      } else {
        alert('Email ou mot de passe incorrect');
      }
    }, err => {
      alert('Erreur serveur');
    });
  }
}
