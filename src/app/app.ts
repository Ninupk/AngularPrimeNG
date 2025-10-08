import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import { PrimeDemoComponent } from './prime-demo/prime-demo';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('AngularPrimeNG');
}



bootstrapApplication(PrimeDemoComponent, {
  providers: [
    provideAnimations(),
    providePrimeNG({ ripple: true }),
    MessageService,
  ],
});
