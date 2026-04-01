import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { AppStateService } from '../app-state.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-box',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './box.component.html',
  styleUrl: './box.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxComponent {
  @Input() id!: number;

  constructor(public state: AppStateService) {}

  select() {
    this.state.selectBox(this.id);
  }

  hasSelection$ = this.state.selections$.pipe(
    map((selections) => !!selections[this.id])
  );

  getSelectionKey(selections: any, id: number): string {
    return selections?.[id]?.key ?? 'Select';
  }

  getSelectionValue(selections: any, id: number): number {
    return selections?.[id]?.value ?? '';
  }
}
