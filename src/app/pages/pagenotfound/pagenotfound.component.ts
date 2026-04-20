import { Component } from '@angular/core';
import { SHARED_IMPORTS } from '../../sharedmodule/SHARED_IMPORTS';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pagenotfound',
  standalone: true,
  imports: [SHARED_IMPORTS,RouterModule],
  templateUrl: './pagenotfound.component.html',
  styleUrl: './pagenotfound.component.css'
})
export class PagenotfoundComponent {

}
