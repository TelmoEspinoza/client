// ApplicationConfig is an Interface
// This Interface contains application-level configuration that Angular understands during bootstrap.
// provideBrowserGlobalErrorListeners IS a TypeScript Function.
// provideBrowserGlobalErrorListeners sets up global error handling for the application.
// It listens for unhandled errors and unhandled promise rejections in the browser and
// allows you to handle them globally.
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
// routes is a TypeScript Variable. It is an array of route configurations that define the
// navigation paths for the application. Each route configuration typically includes a path
// and a component to render when that path is accessed.
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
// appConfig is a JavaScript OBJECT created at runtime.
// Angular reads this object during bootstrap (in main.ts)
// and uses it to configure the entire application.
export const appConfig: ApplicationConfig = {
  // providers is a Property of the appConfig object.
  // providers is an ARRAY of provider definitions.
  // Each provider tells Angular how to create or register something
  // inside the Dependency Injection (DI) system.
  providers: [
    // Calling provideBrowserGlobalErrorListeners() function
    // This allows Angular to catch and handle uncaught runtime errors.
    // These listeners are registered once and live for the entire app lifetime.
    provideBrowserGlobalErrorListeners(),
    // Calling provideRouter(routes)
    // - Function is executed
    // - routes array is passed as input
    // - Angular Router is initialized
    // - Navigation rules are registered
    provideRouter(routes),
    // Calling provideHttpClient() function
    // This sets up the HttpClient service in Angular, allowing you to make HTTP requests
    // to backend APIs. It registers the necessary providers for HttpClient to work.
    provideHttpClient(),
  ],
};
