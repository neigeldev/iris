import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { HlmButtonDirective } from '@iris/helm/button';

@Component({
  selector: 'app-root',
  imports: [HlmButtonDirective],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly theme = signal<'light' | 'dark'>('light');

  protected toggleTheme(): void {
    const next = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
  }
}
