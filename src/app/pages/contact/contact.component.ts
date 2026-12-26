import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  readonly contactForm = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]]
  });
  readonly submitted = signal(false);

  enviar() {
    this.submitted.set(false);
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }
    // Demo sin backend: aquí iría la llamada al servicio que envíe el mensaje.
    this.submitted.set(true);
    this.contactForm.reset();
  }

  isInvalid(field: 'email' | 'message') {
    const control = this.contactForm.controls[field];
    return control.invalid && control.touched;
  }

  hasErrors(field: 'email' | 'message', typeError: string) {
    return this.isInvalid(field) && this.contactForm.controls[field].hasError(typeError);
  }

}
