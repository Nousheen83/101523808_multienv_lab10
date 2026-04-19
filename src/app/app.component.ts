import { Component } from '@angular/core';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  template: `
    <h1>Environment: {{envName}}</h1>
    <p>API URL: {{api}}</p>
  `
})
export class AppComponent {
  envName = environment.name;
  api = environment.apiUrl;
}