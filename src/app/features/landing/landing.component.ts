import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SolutionsComponent } from './components/solutions/solutions.component';
import { ServicesComponent } from './components/services/services.component';
import { VisionMissionComponent } from './components/vision-mission/vision-mission.component';
import { PlatformsComponent } from './components/platforms/platforms.component';
import { ClientSuccessComponent } from './components/client-success/client-success.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    SolutionsComponent,
    ServicesComponent,
    VisionMissionComponent,
    PlatformsComponent,
    ClientSuccessComponent
  ],
  templateUrl: './landing.component.html'
})
export class LandingComponent {}
