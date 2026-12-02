import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from './core/services/theme.service';
import { ApiPlaygroundComponent } from './features/api-playground/api-playground.component';
import { HeroBentoComponent } from './features/hero-bento/hero-bento.component';
import { NavbarComponent } from './features/navbar/navbar.component';
import { SignalsVisualizerComponent } from './features/signals-visualizer/signals-visualizer.component';
import { WorkAndContactComponent } from './features/work-and-contact/work-and-contact.component';
import { ThemeDrawerComponent } from './shared/components/theme-drawer/theme-drawer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroBentoComponent,
    ApiPlaygroundComponent,
    SignalsVisualizerComponent,
    WorkAndContactComponent,
    ThemeDrawerComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly themeService = inject(ThemeService);
  readonly currentYear = new Date().getFullYear();
}
