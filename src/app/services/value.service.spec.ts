import { waitForAsync, TestBed } from '@angular/core/testing';

import { firstValueFrom } from 'rxjs';

import { ValueService } from './value.service';

describe('ValueService', () => {
  let service: ValueService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ValueService]
    });
    service = TestBed.inject(ValueService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('Tests for getValue', () => {
    it('should return "my value"', () => {
      expect(service.getValue()).toBe('my value');
    });
  });

  describe('Tests for setValue', () => {
    it('should change the value', () => {
      expect(service.getValue()).toBe('my value');
      service.setValue('new value');
      expect(service.getValue()).toBe('new value');
    });
  });

  describe('Tests for getPromiseValue', () => {
    it('should return "promise value" from promise traditional', (doneFn) => {
      service.getPromiseValue()
        .then(value => {
          expect(value).toBe('promise value');
          doneFn();
        });
    });

    it('should return "promise value" from promise async', waitForAsync(async () => {
      const value = await service.getPromiseValue();
      expect(value).toBe('promise value');
    }));
  });

  describe('Test for getObservableValue', () => {
    it('should return "observable value"', (doneFn) => {
      service.getObservableValue().subscribe((value) => {
        expect(value).toBe('observable value');
        doneFn();
      });
    })
  })

  describe('Test for getObservableValue Sync', () => {
    it('should return "observable value"', waitForAsync(async () => {
      const value = await firstValueFrom(service.getObservableValue());
      expect(value).toBe('observable value');
    }));
  });
});
