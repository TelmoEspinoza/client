// Routes is Type Alias in TypeScript.
// Routes describes the STRUCTURE of routing configuration.
// Internally, it is equivalent to:
//   Route[]
// Meaning:
// - An ARRAY
// - Each element is a Route object
// - Each Route object defines how a URL maps to a Component
import { Routes } from '@angular/router';
// Home, Customer, About Components
// Each class is decorated with @Component, making it an Angular Component.
// Angular Router uses these classes to:
// - Create component instances
// - Render their templates
// - Insert them into <router-outlet>
import { Home } from './home/home';
import { Customer } from './customer/customer';
import { About } from './about/about';
import { Order } from './order/order';
import { OrderDetail } from './order-detail/order-detail';
import { Orderevent } from './orderevent/orderevent';
import { Twowaybinding } from './twowaybinding/twowaybinding';
// routes IS a Constant Object (Array)
// This array defines ALL navigation rules of the application.
// Angular Router:
// - Reads this configuration ONCE at startup
// - Stores it internally
// - Uses it to match URLs during navigation
export const routes: Routes = [
  // Default Route
  // path: ''
  // Empty path represents the ROOT URL.
  // Example: http://localhost:4200/
  // When the browser URL matches exactly '',
  // Angular Router:
  // - Creates an instance of Home component
  // - Renders its template
  // - Inserts it into <router-outlet>
  { path: '', component: Home },
  // Customer Route
  // path: 'customer'
  // Matches the URL: http://localhost:4200/customer
  // Router behavior:
  // - Destroys the previously routed component (if any)
  // - Creates Customer component
  // - Renders Customer template inside <router-outlet>
  { path: 'customer', component: Customer },
  // About Route
  // path: 'about'
  // Matches the URL: http://localhost:4200/about
  // Router behavior:
  // - Creates About component
  // - Displays it inside <router-outlet>
  { path: 'about', component: About },
  { path: 'order', component: Order },
  { path: 'order-detail', component: OrderDetail },
  { path: 'orderevent', component: Orderevent },
  { path: 'twowaybinding', component: Twowaybinding },
];
