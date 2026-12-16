import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PaginaNoEncontrada } from './pagina-no-encontrada';

describe('PaginaNoEncontrada', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaNoEncontrada],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('debe mostrar el mensaje de error 404', () => {
    const fixture = TestBed.createComponent(PaginaNoEncontrada);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Error 404');
    expect(compiled.querySelector('h2')?.textContent).toContain('Página no encontrada');
  });

  it('debe mostrar un enlace para volver al inicio', () => {
    const fixture = TestBed.createComponent(PaginaNoEncontrada);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const enlace = compiled.querySelector('a');

    expect(enlace).not.toBeNull();
    expect(enlace?.textContent).toContain('Volver al inicio');
    expect(enlace?.getAttribute('href')).toBe('/');
  });
});