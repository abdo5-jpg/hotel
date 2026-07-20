import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './pages/menu/menu.component';
import { BlogComponent } from './pages/blog/blog.component';
import { ReservationComponent } from './pages/reservation/reservation.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'menu', component: MenuComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'reservation', component: ReservationComponent },
  { path: '**', redirectTo: '' }
];