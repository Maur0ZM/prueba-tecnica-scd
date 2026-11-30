import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormularioObra } from './formulario-obra';

describe('FormularioObra', () => {
  let component: FormularioObra;
  let fixture: ComponentFixture<FormularioObra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioObra],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioObra);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
