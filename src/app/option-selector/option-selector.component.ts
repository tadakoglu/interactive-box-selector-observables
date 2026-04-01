import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AppStateService } from '../app-state.service';
import { OptionValue } from '../types/option-value.type';
import { IsSelectedPipe } from '../pipes/is-selected.pipe';

@Component({
  selector: 'app-option-selector',
  standalone: true,
  imports: [AsyncPipe, IsSelectedPipe],
  templateUrl: './option-selector.component.html',
  styleUrl: './option-selector.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OptionSelectorComponent {
  constructor(public state: AppStateService) {}

  select(option: OptionValue) {
    this.state.selectOption(option);
  }

  public selections$ = this.state.selections$;
}
