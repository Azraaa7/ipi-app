import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthServis } from '../auth.service';

@Component({
    selector: 'app-login-register',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './login-register.component.html',
    styleUrl: './login-register.component.css'
})
export class LoginRegisterComponent {

    loginMod = true;

    prijava = {
        email: '',
        password: ''
    };

    registracija = {
        ime: '',
        email: '',
        password: '',
        boja: 'zelena'
    };

    constructor(private router: Router, private authServis: AuthServis) { }

    promijeniMod() {
        if (this.loginMod == true) {
            this.loginMod = false;
        } else {
            this.loginMod = true;
        }
    }

    potvrdi() {
        if (this.loginMod == true) {
            // Login logika
            if (this.prijava.email != '' && this.prijava.password != '') {
                this.authServis.prijava(this.prijava.email);
            } else {
                alert('Molimo unesite podatke.');
            }
        } else {
            // Registracija logika
            if (this.registracija.email != '' && this.registracija.password != '') {
                this.authServis.prijava(this.registracija.email);
            } else {
                alert('Molimo unesite podatke.');
            }
        }
    }
}
