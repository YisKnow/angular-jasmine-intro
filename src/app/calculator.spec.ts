import { Calculator } from './calculator';

xdescribe('Test for Calculator', () => {
  describe('Tests for multiply', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator();
    });

    it('#multiply should return a nine', () => {
      // Arrange
      // Act
      const result = calculator.multiply(3, 3);
      // Assert
      expect(result).toEqual(9);
    });

    it('#multiply should return a four', () => {
      // Arrange
      // Act
      const result = calculator.multiply(2, 2);
      // Assert
      expect(result).toEqual(4);
    });

    it('#divide should return a some numbers', () => {
      // Arrange
      // Act
      const result = calculator.divide(6, 3);
      // Assert
      expect(result).toEqual(2);
    });
  })

  describe('Tests for division', () => {
    let calculator: Calculator;

    beforeEach(() => {
      calculator = new Calculator();
    });

    it('#divide for a zero', () => {
      // Assert
      expect(calculator.divide(6, 0)).toBeNull();
      expect(calculator.divide(5, 0)).toBeNull();
      expect(calculator.divide(123456789, 0)).toBeNull();
    });

    it('test matchers', () => {
      const name = 'yisus';
      let name2;

      expect(name).toBeDefined();
      expect(name2).toBeUndefined();

      expect(1 + 3 === 4).toBeTruthy();
      expect(1 + 1 === 3).toBeFalsy();

      expect(5).toBeLessThan(10);
      expect(20).toBeGreaterThan(10);

      expect('123456').toMatch(/123/);
      expect(['apples', 'oranges', 'pears']).toContain('oranges');
    });
  })
});
