import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BoxesContainerComponent } from './boxes-container/boxes-container.component';
import { OptionSelectorComponent } from './option-selector/option-selector.component';
import { AppStateService } from './app-state.service';
import { SumComponent } from './sum/sum.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BoxesContainerComponent, OptionSelectorComponent, SumComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  constructor(public state: AppStateService) {}

  clear() {
    this.state.clearAll();
  }
}
