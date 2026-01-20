import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthServis {

    // Status prijave (da li je korisnik tu)
    public statusPrijave = new BehaviorSubject<boolean>(false);

    constructor(private router: Router) {
        this.provjeriStatus();
    }

    provjeriStatus() {
        const sacuvano = localStorage.getItem('prijavljenKorisnik');
        if (sacuvano) {
            this.statusPrijave.next(true);
        } else {
            this.statusPrijave.next(false);
        }
    }

    prijava(email: string) {
        localStorage.setItem('prijavljenKorisnik', email);
        this.statusPrijave.next(true);
        this.router.navigate(['/profile']);
    }

    odjava() {
        localStorage.removeItem('prijavljenKorisnik');
        this.statusPrijave.next(false);
        this.router.navigate(['/login']);
    }
}
