import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'login', loadComponent: () => import('./login-register/login-register.component').then(m => m.LoginRegisterComponent) },
    { path: 'profile', loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent) },
    { path: 'popis', loadComponent: () => import('./popis/popis.component').then(m => m.PopisComponent) },
    { path: 'raspored', loadComponent: () => import('./raspored/raspored.component').then(m => m.RasporedComponent) },
    { path: 'kontakt', loadComponent: () => import('./kontakt/kontakt.component').then(m => m.KontaktComponent) },
    { path: 'fun-zone/bingo', loadComponent: () => import('./fun-zone/bingo/bingo.component').then(m => m.BingoComponent) },
    { path: 'fun-zone/kviz', loadComponent: () => import('./fun-zone/kviz/kviz.component').then(m => m.KvizComponent) },
    { path: 'fun-zone/kanban', loadComponent: () => import('./fun-zone/kanban/kanban.component').then(m => m.KanbanComponent) },
    { path: 'fun-zone/whiteboard', loadComponent: () => import('./fun-zone/whiteboard/whiteboard.component').then(m => m.WhiteboardComponent) },
    { path: 'fun-zone/visionboard', loadComponent: () => import('./fun-zone/vision-board/vision-board.component').then(m => m.VisionBoardComponent) },
    { path: 'trackers', loadComponent: () => import('./trackers/trackers.component').then(m => m.TrackersComponent) },
];
