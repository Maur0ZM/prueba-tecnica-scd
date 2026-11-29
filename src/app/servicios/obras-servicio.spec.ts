import { TestBed } from '@angular/core/testing';
import { ObrasServicio } from './obras-servicio';

describe('ObrasServicio', () => {
  let service: ObrasServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObrasServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
