import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InicioComponent } from './inicio';

describe('InicioComponent', () => {
  let component: InicioComponent;
  let fixture: ComponentFixture<InicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InicioComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InicioComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('debe crear el componente de inicio', () => {
    expect(component).toBeTruthy();
  });

  it('debe contener el nombre del proyecto PokeStock', () => {
    expect(component.nombreProyecto).toBe('PokeStock');
  });

  it('debe tener un producto destacado', () => {
    expect(component.productoDestacado.id).toBe('PROD001');
  });
});