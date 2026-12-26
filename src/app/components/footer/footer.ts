import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslationService } from '../../services/translation.service';
import { Reveal } from '../../directives/reveal';

type FormStatus = 'idle' | 'missing' | 'bad-email' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule, Reveal],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  ts = inject(TranslationService);

  readonly year = new Date().getFullYear();

  // Formulario de contacto
  formName    = signal('');
  formEmail   = signal('');
  formSubject = signal('');
  formMessage = signal('');
  formStatus  = signal<FormStatus>('idle');

  async sendForm() {
    if (this.formStatus() === 'sending') return;

    if (!this.formName().trim() || !this.formEmail().trim() || !this.formMessage().trim()) {
      this.formStatus.set('missing');
      return;
    }
    if (!this.isValidEmail(this.formEmail())) {
      this.formStatus.set('bad-email');
      return;
    }
    this.formStatus.set('sending');

    const SERVICE_ID  = 'service_jt940vb';
    const TEMPLATE_ID = 'template_35qlz1r';
    const PUBLIC_KEY  = '1tCuiJ8MA0pCKl5MS';

    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id:  SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id:     PUBLIC_KEY,
          template_params: {
            from_name:  this.formName(),
            from_email: this.formEmail(),
            subject:    this.formSubject(),
            message:    this.formMessage(),
          }
        })
      });
      this.formStatus.set(res.ok ? 'success' : 'error');
    } catch {
      this.formStatus.set('error');
    }

    if (this.formStatus() === 'success') {
      this.formName.set(''); this.formEmail.set('');
      this.formSubject.set(''); this.formMessage.set('');
    }
    setTimeout(() => this.formStatus.set('idle'), 5000);
  }

  private isValidEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }
}
