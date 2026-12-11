import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { MenuPageComponent } from './pages/menu/menu-page.component';
import { AboutPageComponent } from './pages/about/about-page.component';
import { GalleryPageComponent } from './pages/gallery/gallery-page.component';
import { ContactPageComponent } from './pages/contact/contact-page.component';

export const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Maré — Beach Café' },
  { path: 'menu', component: MenuPageComponent, title: 'Menu — Maré Beach Café' },
  { path: 'about', component: AboutPageComponent, title: 'About — Maré Beach Café' },
  { path: 'gallery', component: GalleryPageComponent, title: 'Gallery — Maré Beach Café' },
  { path: 'contact', component: ContactPageComponent, title: 'Contact — Maré Beach Café' },
  { path: '**', redirectTo: '' },
];
