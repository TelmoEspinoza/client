import { Component } from '@angular/core';
import { Welcome } from '../welcome/welcome';
@Component({
  selector: 'app-about',
  imports: [Welcome],
  templateUrl: './about.html',
})
export class About {
   protected readonly interpolationSample = ' interpolationSample';
}
