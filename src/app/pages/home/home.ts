import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { environment } from '../../../environments/environment';

const HUBSPOT_SCRIPT_ID = 'hubspot-forms-embed';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  year = new Date().getFullYear();
  appName = environment.APP_NAME;

  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle(`${this.appName} - Track your daily habits with ease.`);
    this.meta.addTag({
      name: 'description',
      content: 'Track your habits and unlock your productivity potential.',
    });
  }

  ngAfterViewInit() {
    this.loadContactForm();
  }

  loadContactForm() {

    const renderForm = () => {
      const hbspt = (window as any).hbspt;
      const target = document.getElementById('hubspot-form');
      if (!hbspt?.forms || !target) return;

      target.innerHTML = '';
      hbspt.forms.create({
        region: 'na2',
        portalId: '244012357',
        formId: 'b85d658a-d716-4d68-b49b-4e210f3a8a38',
        target: '#hubspot-form',
      });
    };

    if ((window as any).hbspt?.forms) {
      renderForm();
      return;
    }

    const existing = document.getElementById(HUBSPOT_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', renderForm);
      return;
    }

    const script = document.createElement('script');
    script.id = HUBSPOT_SCRIPT_ID;
    script.src = 'https://js-na2.hsforms.net/forms/v2.js';
    script.defer = true;
    script.onload = () => {
      renderForm();
    };

    document.body.appendChild(script);
  }
}
