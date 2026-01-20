import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ElementPloce {
    id: number;
    tip: 'biljeska' | 'slika' | 'citat';
    sadrzaj: string;
    lijevo: number;
    vrh: number;
    boja?: string;
    zIndex: number;
}

@Component({
    selector: 'app-vision-board',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './vision-board.component.html',
    styleUrl: './vision-board.component.css'
})
export class VisionBoardComponent implements OnInit {
    elementi: ElementPloce[] = [];

    elementKojiSePomjera: ElementPloce | null = null;
    najvisiIndex = 1;

    boje = ["color1", "color2", "color3", "color4", "color5", "color6"];

    primjeriSlika = [
        "assets/slika1.png",
        "assets/slika2.png",
        "assets/slika3.png",
        "assets/slika4.png"
    ];

    citati = [
        "“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke",
        "“Tehnologija je riječ koja opisuje nešto što još ne funkcioniše.” – Douglas Adams",
        "“Ne osnivate zajednice. Zajednice već postoje. Pitanje je kako im možete pomoći da budu bolje.” – Mark Zuckerberg"
    ];

    ngOnInit() {
        this.ucitajPlocu();
    }

    dodajBiljesku() {
        var novaBiljeska = {
            id: Date.now(),
            tip: 'biljeska' as 'biljeska', // Mora biti castano jer je TypeScript strog
            sadrzaj: 'Napiši nešto...',
            lijevo: Math.random() * 400,
            vrh: Math.random() * 200,
            boja: this.boje[Math.floor(Math.random() * this.boje.length)],
            zIndex: ++this.najvisiIndex
        };
        this.elementi.push(novaBiljeska);
    }

    dodajSliku() {
        var novaSlika = {
            id: Date.now(),
            tip: 'slika' as 'slika',
            sadrzaj: this.primjeriSlika[Math.floor(Math.random() * this.primjeriSlika.length)],
            lijevo: Math.random() * 400,
            vrh: Math.random() * 200,
            zIndex: ++this.najvisiIndex
        };
        this.elementi.push(novaSlika);
    }

    dodajCitat() {
        var noviCitat = {
            id: Date.now(),
            tip: 'citat' as 'citat',
            sadrzaj: this.citati[Math.floor(Math.random() * this.citati.length)],
            lijevo: Math.random() * 400,
            vrh: Math.random() * 200,
            zIndex: ++this.najvisiIndex
        };
        this.elementi.push(noviCitat);
    }

    zapocniPomjeranje(dogadjaj: MouseEvent, element: ElementPloce) {
        dogadjaj.preventDefault();

        this.elementKojiSePomjera = element;
        this.elementKojiSePomjera.zIndex = ++this.najvisiIndex;

        var pocetniX = dogadjaj.clientX;
        var pocetniY = dogadjaj.clientY;

        var pocetnoLijevo = element.lijevo;
        var pocetnoVrh = element.vrh;

        const pomjeranjeMisa = (e: MouseEvent) => {
            var razlikaX = e.clientX - pocetniX;
            var razlikaY = e.clientY - pocetniY;

            element.lijevo = pocetnoLijevo + razlikaX;
            element.vrh = pocetnoVrh + razlikaY;
        };

        const krajPomjeranja = () => {
            document.removeEventListener('mousemove', pomjeranjeMisa);
            document.removeEventListener('mouseup', krajPomjeranja);
            this.elementKojiSePomjera = null;
        };

        document.addEventListener('mousemove', pomjeranjeMisa);
        document.addEventListener('mouseup', krajPomjeranja);
    }

    obrisiElement(element: ElementPloce) {
        // Rucno brisanje umjesto filtera (studentski stil)
        var novaLista = [];
        for (var i = 0; i < this.elementi.length; i++) {
            if (this.elementi[i] !== element) {
                novaLista.push(this.elementi[i]);
            }
        }
        this.elementi = novaLista;
    }

    ocistiPlocu() {
        if (confirm('Jeste li sigurni?')) {
            this.elementi = [];
            localStorage.removeItem('visionBoardItems');
        }
    }

    snimiPlocu() {
        localStorage.setItem('visionBoardItems', JSON.stringify(this.elementi));
        alert('Ploča spašena!');
    }

    ucitajPlocu() {
        var podaci = localStorage.getItem('visionBoardItems');
        if (podaci) {
            this.elementi = JSON.parse(podaci);
        }
    }

    promjenaTeksta(dogadjaj: any, element: ElementPloce) {
        element.sadrzaj = dogadjaj.target.innerText;
    }
}
