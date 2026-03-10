import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

// Highlights rows for pending leave requests with a yellow background
// Usage: <div [appHighlightPending]="request.status">
@Directive({
  selector: '[appHighlightPending]',
})
export class HighlightPendingDirective implements OnChanges {
  @Input() appHighlightPending: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    if (this.appHighlightPending === 'Pending') {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '#fff8e1');
      this.renderer.setStyle(this.el.nativeElement, 'borderLeft', '4px solid #ffc107');
    } else if (this.appHighlightPending === 'Approved') {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '#e8f5e9');
      this.renderer.setStyle(this.el.nativeElement, 'borderLeft', '4px solid #4caf50');
    } else if (this.appHighlightPending === 'Rejected') {
      this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '#ffebee');
      this.renderer.setStyle(this.el.nativeElement, 'borderLeft', '4px solid #f44336');
    } else {
      this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
      this.renderer.removeStyle(this.el.nativeElement, 'borderLeft');
    }
  }
}
