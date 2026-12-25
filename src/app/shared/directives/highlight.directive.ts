import { Directive, ElementRef, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
  host: {
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
  },
})
export class HighlightDirective {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);

  readonly appHighlight = input<string>('rgba(121, 87, 213, 0.06)');
  private originalBackground: string | null = null;

  onMouseEnter(): void {
    const el = this.elementRef.nativeElement;
    if (this.originalBackground === null) {
      this.originalBackground = el.style.backgroundColor || '';
    }
    const tint = this.appHighlight() || 'rgba(121, 87, 213, 0.06)';
    this.renderer.setStyle(el, 'transition', 'background-color 180ms ease, transform 180ms ease');
    this.renderer.setStyle(el, 'background-color', tint);
  }

  onMouseLeave(): void {
    const el = this.elementRef.nativeElement;
    this.renderer.setStyle(el, 'background-color', this.originalBackground ?? '');
  }
}
