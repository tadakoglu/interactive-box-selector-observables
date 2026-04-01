import { Injectable } from '@angular/core';
import { BehaviorSubject, filter, map, share, take } from 'rxjs';
import { OptionValue } from './types/option-value.type';

@Injectable({
  providedIn: 'root',
})
export class AppStateService {
  private boxesSubject = new BehaviorSubject<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  boxes$ = this.boxesSubject.asObservable();
  maxBoxes$ = this.boxes$.pipe(map((boxes) => boxes.length));

  private selectedBoxIdSubject = new BehaviorSubject<number | null>(
    parseInt(localStorage.getItem('selectedBoxId') ?? '') || null
  );
  selectedBoxId$ = this.selectedBoxIdSubject.asObservable();

  private selectionsLocalStorage = JSON.parse(
    localStorage.getItem('selections') || '{}'
  );
  private selectionsSubject = new BehaviorSubject<Record<number, OptionValue>>(
    this.selectionsLocalStorage
  );

  selections$ = this.selectionsSubject.asObservable().pipe(share());

  totalSum$ = this.selections$.pipe(
    map((selections) =>
      Object.values(selections).reduce((sum, opt) => sum + (opt.value || 0), 0)
    )
  );

  options: OptionValue[] = [
    { key: 'Apple', value: 12.5 },
    { key: 'Banana', value: 7.3 },
    { key: 'Orange', value: 15.8 },
    { key: 'Mango', value: 3.6 },
    { key: 'Lemon', value: 21.4 },
    { key: 'Peach', value: 9.2 },
    { key: 'Cherry', value: 14.7 },
    { key: 'Pear', value: 6.9 },
    { key: 'Kiwi', value: 18.1 },
    { key: 'Pineapple', value: 5.75 },
  ];

  selectBox(id: number) {
    this.selectedBoxIdSubject.next(id);
    localStorage.setItem('selectedBoxId', JSON.stringify(id));
  }

  selectOption(option: OptionValue) {
    const boxId = this.selectedBoxIdSubject.value;
    if (boxId === null) return;

    const current = this.selectionsSubject.value;

    const updatedSelections = {
      ...current,
      [boxId]: option,
    };
    this.selectionsSubject.next(updatedSelections);

    localStorage.setItem('selections', JSON.stringify(updatedSelections));

    this.selectNextBox(boxId);
  }

  selectNextBox(boxId: number) {
    this.maxBoxes$
      .pipe(
        take(1),
        filter((maxBoxes) => boxId < maxBoxes), //if
        map(() => boxId + 1)
      )
      .subscribe((nextId) => {
        this.selectedBoxIdSubject.next(nextId);
      });
  }

  clearAll() {
    this.selectionsSubject.next({});
    this.selectedBoxIdSubject.next(null);
    localStorage.removeItem('selections');
    localStorage.removeItem('selectedBoxId');
  }
}
