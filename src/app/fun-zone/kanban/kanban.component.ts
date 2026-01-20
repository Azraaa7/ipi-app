import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Zadatak {
    id: number;
    tekst: string;
    status: 'za-uraditi' | 'u-toku' | 'gotovo';
}

@Component({
    selector: 'app-kanban',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './kanban.component.html',
    styleUrl: './kanban.component.css'
})
export class KanbanComponent {

    zadaci: Zadatak[] = [];
    prikaziProzorZaZadatke = false;
    prikaziProzorZaBrisanje = false;
    noviZadatakTekst = '';
    zadatakKojiSePrevlaci: Zadatak | null = null;

    dodajZadatak() {
        if (this.noviZadatakTekst != '') {
            var novi = {
                id: Date.now(),
                tekst: this.noviZadatakTekst,
                status: 'za-uraditi' as 'za-uraditi'
            };
            this.zadaci.push(novi);
            this.noviZadatakTekst = '';
            this.prikaziProzorZaZadatke = false;
        }
    }

    dajZadatke(status: 'za-uraditi' | 'u-toku' | 'gotovo') {
        var rezultat = [];
        for (var i = 0; i < this.zadaci.length; i++) {
            if (this.zadaci[i].status == status) {
                rezultat.push(this.zadaci[i]);
            }
        }
        return rezultat;
    }

    ocistiPlocu() {
        this.zadaci = [];
        this.prikaziProzorZaBrisanje = false;
    }

    snimiPlocu() {
        alert('Snimanje nije implementirano.');
    }

    zapocniPrevlacenje(dogadjaj: any, zadatak: Zadatak) {
        this.zadatakKojiSePrevlaci = zadatak;
    }

    dozvoliSpustanje(dogadjaj: any) {
        dogadjaj.preventDefault();
    }

    spustiZadatak(dogadjaj: any, noviStatus: 'za-uraditi' | 'u-toku' | 'gotovo') {
        dogadjaj.preventDefault();
        if (this.zadatakKojiSePrevlaci != null) {
            this.zadatakKojiSePrevlaci.status = noviStatus;
            this.zadatakKojiSePrevlaci = null;
        }
    }
}
