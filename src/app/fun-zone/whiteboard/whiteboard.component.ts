import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-whiteboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './whiteboard.component.html',
    styleUrl: './whiteboard.component.css'
})
export class WhiteboardComponent implements AfterViewInit {
    @ViewChild('board') platnoRef!: ElementRef<HTMLCanvasElement>;

    private ctx!: CanvasRenderingContext2D;
    private crtanjeUProku = false;
    public brisanje = false;

    boja = '#000000';
    velicinaCetke = 3;

    constructor() { }

    ngAfterViewInit() {
        // Pristupamo elementu direktno
        const canvas = this.platnoRef.nativeElement;
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        var context = canvas.getContext('2d');
        if (context != null) {
            this.ctx = context;
        }
    }

    zapocniCrtanje(e: any) {
        this.crtanjeUProku = true;
        this.crtaj(e);
    }

    zavrsiCrtanje() {
        this.crtanjeUProku = false;
        this.ctx.beginPath();
    }

    crtaj(e: any) {
        if (this.crtanjeUProku == false) return;

        const canvas = this.platnoRef.nativeElement;
        const rect = canvas.getBoundingClientRect();

        let misX, misY;

        // Provjera da li je mis ili dodir (studentski nacin)
        if (e.clientX) {
            misX = e.clientX;
            misY = e.clientY;
        } else {
            misX = e.touches[0].clientX;
            misY = e.touches[0].clientY;
            e.preventDefault();
        }

        const x = misX - rect.left;
        const y = misY - rect.top;

        this.ctx.lineWidth = this.velicinaCetke;
        this.ctx.lineCap = 'round';

        if (this.brisanje == true) {
            this.ctx.strokeStyle = '#FFFFFF';
        } else {
            this.ctx.strokeStyle = this.boja;
        }

        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
    }

    ukljuciGumicu() {
        if (this.brisanje == true) {
            this.brisanje = false;
        } else {
            this.brisanje = true;
        }
    }

    ocistiSve() {
        const canvas = this.platnoRef.nativeElement;
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    snimiSliku() {
        const link = document.createElement('a');
        link.download = 'moj_crtez.png';
        link.href = this.platnoRef.nativeElement.toDataURL();
        link.click();
    }

    promijeniBoju(dogadjaj: any) {
        this.boja = dogadjaj.target.value;
        this.brisanje = false;
    }

    promijeniVelicinu(dogadjaj: any) {
        this.velicinaCetke = dogadjaj.target.value;
    }
}
