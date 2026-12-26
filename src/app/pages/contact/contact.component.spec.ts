import { TestBed } from '@angular/core/testing';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  const setup = () => {
    const fixture = TestBed.createComponent(ContactComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const type = (selector: string, value: string) => {
      const input = element.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector)!;
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const submit = () => {
      element.querySelector('form')!.dispatchEvent(new Event('submit'));
      fixture.detectChanges();
    };
    return { element, type, submit };
  };

  it('muestra los errores al enviar el formulario vacío', () => {
    const { element, submit } = setup();
    submit();
    expect(element.querySelector('#contact-email-error')?.textContent).toContain('obligatorio');
    expect(element.querySelector('#contact-message-error')?.textContent).toContain('obligatorio');
    expect(element.querySelector('#contact-email')?.getAttribute('aria-invalid')).toBe('true');
    expect(element.querySelector('[role=status]')).toBeNull();
  });

  it('distingue un correo mal escrito y un mensaje corto', () => {
    const { element, type, submit } = setup();
    type('#contact-email', 'no-es-un-correo');
    type('#contact-message', 'corto');
    submit();
    expect(element.textContent).toContain('El formato del correo no es válido');
    expect(element.textContent).toContain('Escribe al menos 10 caracteres');
  });

  it('confirma y limpia el formulario cuando es válido', () => {
    const { element, type, submit } = setup();
    type('#contact-email', 'ana@ejemplo.com');
    type('#contact-message', 'Un mensaje suficientemente largo');
    submit();
    expect(element.querySelector('[role=status]')?.textContent).toContain('Formulario correcto');
    expect(element.querySelector<HTMLInputElement>('#contact-email')?.value).toBe('');
    expect(element.textContent).not.toContain('obligatorio');
  });
});
