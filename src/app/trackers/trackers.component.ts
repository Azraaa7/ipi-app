import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-trackers',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './trackers.component.html',
    styleUrl: './trackers.component.css'
})
export class TrackersComponent {
    trenutniTracker = '';

    // 1. SLEEP TRACKER
    satiSna = 0;
    datumSna = '';
    istorijaSna: any[] = [];

    spasiSan() {
        if (this.satiSna > 0 && this.datumSna != '') {
            var noviUnos = { sati: this.satiSna, datum: this.datumSna };
            this.istorijaSna.push(noviUnos);
            alert('Podaci o snu spašeni!');
            this.satiSna = 0;
        } else {
            alert('Molimo unesite podatke.');
        }
    }

    // 2. MEAL TRACKER
    obrok = '';
    kalorije = 0;
    istorijaObroka: any[] = [];

    spasiObrok() {
        if (this.obrok != '') {
            var noviObrok = { naziv: this.obrok, kalorije: this.kalorije };
            this.istorijaObroka.push(noviObrok);
            alert('Obrok zabilježen!');
            this.obrok = '';
            this.kalorije = 0;
        }
    }

    // 3. HABIT TRACKER (Navike)
    novaNavika = '';
    navike: any[] = [];

    dodajNaviku() {
        if (this.novaNavika != '') {
            var nova = { tekst: this.novaNavika, uradjeno: false };
            this.navike.push(nova);
            this.novaNavika = '';
        }
    }

    oznaciNaviku(navika: any) {
        if (navika.uradjeno == true) {
            navika.uradjeno = false;
        } else {
            navika.uradjeno = true;
        }
    }

    // 4. STUDY PLANNER
    predmet = '';
    vrijemeUcenja = 0;
    planUcenja: any[] = [];

    dodajUcenje() {
        if (this.predmet != '' && this.vrijemeUcenja > 0) {
            var noviPlan = { predmet: this.predmet, sati: this.vrijemeUcenja };
            this.planUcenja.push(noviPlan);
            alert('Plan učenja dodan!');
            this.predmet = '';
            this.vrijemeUcenja = 0;
        }
    }

    // 5. PIXEL TRACKER (Mood)
    raspolozenje = '';
    datumRaspolozenja = '';
    istorijaRaspolozenja: any[] = [];

    spasiRaspolozenje() {
        if (this.raspolozenje != '' && this.datumRaspolozenja != '') {
            var noviMood = {
                mood: this.raspolozenje,
                datum: this.datumRaspolozenja
            };
            this.istorijaRaspolozenja.push(noviMood);
            alert('Raspoloženje zabilježeno!');
        }
    }

    // 6. WATER TRACKER
    unosVode = '';
    datumVode = '';
    istorijaVode: any[] = [];

    spasiVodu() {
        if (this.unosVode != '' && this.datumVode != '') {
            var noviUnos = { kolicina: this.unosVode, datum: this.datumVode };
            this.istorijaVode.push(noviUnos);
            alert('Unos spašen!');
            this.unosVode = '';
            this.datumVode = '';
        } else {
            alert('Molimo popunite sva polja.');
        }
    }

    // 7. CALENDAR TRACKER (Jednostavan dogadjaj)
    dogadjaj = '';
    datumDogadjaja = '';
    kalendar: any[] = [];

    dodajDogadjaj() {
        if (this.dogadjaj != '' && this.datumDogadjaja != '') {
            var noviDogadjaj = { naslov: this.dogadjaj, datum: this.datumDogadjaja };
            this.kalendar.push(noviDogadjaj);
            this.dogadjaj = '';
            this.datumDogadjaja = '';
            alert('Događaj dodan u kalendar!');
        }
    }

    // 8. TASK/PROJECT PLANNER
    nazivProjekta = '';
    rokProjekta = '';
    listaProjekata: any[] = [];

    dodajProjekat() {
        if (this.nazivProjekta != '' && this.rokProjekta != '') {
            var noviProjekat = { naziv: this.nazivProjekta, rok: this.rokProjekta };
            this.listaProjekata.push(noviProjekat);
            this.nazivProjekta = '';
            this.rokProjekta = '';
            alert('Projekat dodan!');
        }
    }

    otvoriTracker(naziv: string) {
        this.trenutniTracker = naziv;
    }

    nazadNaMeni() {
        this.trenutniTracker = '';
    }
}
