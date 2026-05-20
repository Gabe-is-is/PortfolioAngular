import { Component, OnInit, signal } from '@angular/core';
import { Guest } from '../../../Layouts/guest/guest';

export interface ContactInfo {
  created_at: null | string;
  email: string;
  id: number;
  location: string;
  phone: string;
  schedule: string;
  updated_at: null | string;
}

interface LandingProps {
  contactInfo: ContactInfo;
}

@Component({
  selector: 'app-landing',
  imports: [Guest],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing implements OnInit {
  public landingProps = signal<LandingProps | null>(null);

  async ngOnInit(): Promise<void> {
    const response = await fetch('http://localhost:8000/api/landing');
    const data = (await response.json()) as LandingProps;
    this.landingProps.set(data);
  }
}
