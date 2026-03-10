import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Highlights rows for absent employees with a red background
// Usage: <tr [appHighlightAbsent]="record.status">
@Directive({
  selector: '[appHighlightAbsent]',
})
export class HighlightAbsentDirective implements OnChanges {
  @Input() appHighlightAbsent: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appHighlightAbsent === 'Absent') {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '#ffebee');
      this.renderer.setStyle(this.el.nativeElement, 'borderLeft', '4px solid #f44336');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
      this.renderer.removeStyle(this.el.nativeElement, 'borderLeft');
    }
  }
}
