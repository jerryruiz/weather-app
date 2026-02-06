import { Component, input, output, contentChildren, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabContentDirective } from './tab-content.directive';
import { TabItem } from '../../../interfaces/tab.interface';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
})
export class TabsComponent {
  readonly tabs = input.required<TabItem[]>();
  readonly tabClosed = output<string>();
  readonly activeTabChange = output<string>();

  tabContents = contentChildren(TabContentDirective);
  readonly activeId = signal<string | null>(null);

  readonly activateTemplate = computed(() => {
    const id = this.activeId();
    return this.tabContents().find((d) => d.tabId() === id)?.template ?? null;
  });

  constructor() {
    effect(() => {
      const list = this.tabs();
      const current = this.activeId();

      if (!list || list.length === 0) {
        this.activeId.set(null);
        return;
      }

      const stillExists = current && list.some((t) => t.id === current);
      if (!stillExists) {
        this.setActive(list[0].id);
      }
    });
  }

  setActive(id: string): void {
    this.activeId.set(id);
    this.activeTabChange.emit(id);
  }

  closeTab(id: string, event?: Event): void {
    event?.stopPropagation();
    const list = this.tabs();
    const index = list.findIndex((t) => t.id === id);

    if (index === -1) {
      return;
    }

    this.tabClosed.emit(id);

    if (this.activeId() === id) {
      const nextTab = list[index + 1] ?? list[index - 1];
      if (!nextTab) {
        return;
      }

      this.setActive(nextTab.id);
    }
  }
}
