import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-kviz',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './kviz.component.html',
    styleUrl: './kviz.component.css'
})
export class KvizComponent {

    odgovori: any = {
        pitanje1: '',
        pitanje2: [],
        pitanje3: '',
        pitanje4: [],
        pitanje5: ''
    };

    tekstRezultata = '';
    bodovi = 0;

    kliknutCheckbox(pitanje: string, vrijednost: string, dogadjaj: any) {
        if (dogadjaj.target.checked) {
            this.odgovori[pitanje].push(vrijednost);
        } else {
            var index = this.odgovori[pitanje].indexOf(vrijednost);
            if (index > -1) {
                this.odgovori[pitanje].splice(index, 1);
            }
        }
    }

    provjeri() {
        var bodovi = 0;

        // 1. Pitanje
        if (this.odgovori.pitanje1 == 'b') {
            bodovi = bodovi + 1;
        }

        // 2. Pitanje
        var p2 = this.odgovori.pitanje2;
        if (p2.indexOf('ul') > -1 && p2.indexOf('ol') > -1 && p2.indexOf('li') > -1 && p2.indexOf('br') == -1) {
            bodovi = bodovi + 1;
        }

        // 3. Pitanje
        if (this.odgovori.pitanje3 == 'b') {
            bodovi = bodovi + 1;
        }

        // 4. Pitanje
        var p4 = this.odgovori.pitanje4;
        if (p4.indexOf('href') > -1 && p4.indexOf('src') > -1 && p4.indexOf('alt') > -1 && p4.indexOf('bold') == -1) {
            bodovi = bodovi + 1;
        }

        // 5. Pitanje
        if (this.odgovori.pitanje5 == 'a') {
            bodovi = bodovi + 1;
        }

        this.bodovi = bodovi;
        this.tekstRezultata = 'Vas rezultat je ' + bodovi + ' / 5.';
    }
}
