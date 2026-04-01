import { Component, ChangeDetectionStrategy } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AppStateService } from '../app-state.service';

@Component({
  selector: 'app-sum',
  standalone: true,
  imports: [AsyncPipe, CommonModule],
  templateUrl: './sum.component.html',
  styleUrl: './sum.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SumComponent {
  constructor(public state: AppStateService) {}

  totalSum$ = this.state.totalSum$;
}
