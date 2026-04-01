import { Pipe, PipeTransform } from '@angular/core';
import { OptionValue } from '../types/option-value.type';

@Pipe({
  name: 'isSelected',
  pure: true, // for performance,
  standalone: true,
})
export class IsSelectedPipe implements PipeTransform {
  transform(
    selections: Record<number, OptionValue> | null | undefined,
    selectedBox: number | null,
    optionKey: string | undefined
  ): boolean {
    if (!selections || selectedBox === null || optionKey === undefined)
      return false;
    return selections[selectedBox]?.key === optionKey;
  }
}
