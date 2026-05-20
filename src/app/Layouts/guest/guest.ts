import { Component, input } from '@angular/core';
import { Header } from '../../Components/Layouts/Guest/header/header';
import { Footer } from '../../Components/Layouts/Guest/footer/footer';
import { ContactInfo } from '../../Pages/Visitor/landing/landing';

@Component({
  selector: 'app-guest',
  imports: [Header, Footer],
  templateUrl: './guest.html',
  styleUrl: './guest.css',
})
export class Guest {
  public contactInfo = input.required<ContactInfo>();
}
