import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LandingComponent } from './features/landing/landing.component';
import { AboutPageComponent } from './features/about-page/about-page.component';
import { ProductsPageComponent } from './features/products-page/products-page.component';
import { ServicesPageComponent } from './features/services-page/services-page.component';

const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'products', component: ProductsPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    // Lets links such as routerLink="/" fragment="solutions" scroll to a section.
    anchorScrolling: 'enabled',
    scrollPositionRestoration: 'enabled',
    // Re-run the scroll when the same link is clicked again.
    onSameUrlNavigation: 'reload',
    // Leave room for the fixed top nav.
    scrollOffset: [0, 88]
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
