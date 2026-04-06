// Component() is a special decorator function that Angular uses to:
// - Read metadata
// - Understand how to create and render a component
// - Link a class to a template and styles
// Without @Component, Angular treats the class as a normal TypeScript class.
// signal is a Function
// It is used to:
// - Holds a value
// - Automatically tracks reads
// - Automatically triggers UI updates when value changes
// signal is part of Angular's modern reactivity system.
import { Component, signal } from '@angular/core';
// RouterOutlet is a Directive Class
// This directive acts as a placeholder in the template.
// Angular Router inserts routed component templates here.
// RouterLink is a Directive Class
// This directive enables navigation via links
// without reloading the page. It updates the URL and triggers route changes.
import { RouterOutlet, RouterLink } from '@angular/router';


@Component({
  // selector defines the custom HTML tag for this component.
  // Angular looks for <app-root></app-root> in index.html and attaches this component there.
  selector: 'app-root',
  // Any directives/components/pipes you want to use must be imported here.
  // We import RouterOutlet because app.html contains <router-outlet>.
  // RouterLink enables CLIENT-SIDE navigation in Angular applications.
  imports: [RouterOutlet, RouterLink],
  // templateUrl points to the HTML file that defines the UI of this Root Component.
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
    // title is a reactive state variable created using signal().
  // How it works:
  // - title() → READ value
  // - title.set(newValue) → UPDATE value
  //
  // When the value changes:
  // - Angular automatically re-renders the UI
  //
  // protected:
  // - Accessible inside the class
  // - Accessible inside the template
  // - NOT accessible outside the component
  protected readonly title = signal(' Application client');
  
}
