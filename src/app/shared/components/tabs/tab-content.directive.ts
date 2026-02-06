import { Directive, input, TemplateRef } from '@angular/core';

@Directive({
  selector: '[appTabContent]',
  standalone: true,
})
export class TabContentDirective {
  readonly tabId = input.required<string>({ alias: 'appTabContent' });

  constructor(public template: TemplateRef<unknown>) {}
}
