import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BoxComponent } from '../box/box.component';
import { AppStateService } from '../app-state.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-boxes-container',
  standalone: true,
  imports: [BoxComponent, AsyncPipe],
  templateUrl: './boxes-container.component.html',
  styleUrl: './boxes-container.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BoxesContainerComponent {
  constructor(public state: AppStateService) {}
}
