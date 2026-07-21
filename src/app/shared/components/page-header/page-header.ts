import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',

  templateUrl: './page-header.html',

  styleUrl: './page-header.scss'
})
export class PageHeader {

  /*
   * Input Signals
   * ----------------------------------------------------
   * These values are provided by the parent component.
   *
   * Angular 17+ introduced `input()` as the modern
   * replacement for the @Input() decorator.
   *
   * Since `input()` returns an InputSignal,
   * its value is accessed by calling it as a function.
   *
   * Example:
   *   title()
   *   subtitle()
   */

  title = input.required<string>();

  subtitle = input('');

}