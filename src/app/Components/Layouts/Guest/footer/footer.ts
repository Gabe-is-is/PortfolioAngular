import { Component, input } from '@angular/core';
import { ContactInfo } from '../../../../Pages/Visitor/landing/landing';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  public contactInfo = input.required<ContactInfo>();
}
