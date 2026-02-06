import {
  Component,
  input,
  output,
  contentChild,
  TemplateRef,
  signal,
  computed,
  effect,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalType } from '../../../types/modal.type';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class ModalComponent {
  readonly visible = input<boolean>(false);
  readonly title = input<string>('');
  readonly type = input<ModalType>('info');
  readonly primaryLabel = input<string>('Aceptar');
  readonly secondaryLabel = input<string | undefined>(undefined);
  readonly primaryClick = output<void>();
  readonly secondaryClick = output<void>();

  contentTpl = contentChild<TemplateRef<unknown>>('content');

  readonly headerClass = computed(() => {
    const t = this.type();
    switch (t) {
      case 'success':
        return 'bg-success text-white';
      case 'error':
        return 'bg-danger text-white';
      case 'confirm':
        return 'bg-primary text-white';
      default:
        return 'bg-secondary text-white';
    }
  });

  readonly primaryBtnClass = computed(() => {
    const t = this.type();
    switch (t) {
      case 'success':
        return 'btn-outline-success';
      case 'error':
        return 'btn-outline-danger';
      case 'confirm':
        return 'btn-outline-primary';
      default:
        return 'btn-outline-primary';
    }
  });

  protected show = signal(false);

  constructor() {
    effect(() => {
      const v = this.visible();
      this.show.set(v);
    });
  }

  onPrimary(): void {
    this.primaryClick.emit();
  }

  onSecondary(): void {
    this.secondaryClick.emit();
  }

  onBackdropClick(event: Event): void {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.secondaryClick.emit();
    }
  }
}
