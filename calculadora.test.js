const calculadora = require('./calculadora');

describe('Testar Calculadora', () => {
    test('Deve retornar 5 para a soma de 2 e 3', () => {
        expect(calculadora.somar(2, 3)).toBe(5);
    });
    test('Deve retornar 6 para a multiplicação de 2 e 3', () => {
        expect(calculadora.multiplicar(2, 3)).toBe(6);
    });
    test('Deve retornar 1 para a subtração de 3 e 2', () => {
        expect(calculadora.subtrair(3, 2)).toBe(1);
    });
    test('Deve retornar 4 para a divisão de 8 por 2', () => {
        expect(calculadora.dividir(8, 2)).toBe(4);
    });
    test('Deve lançar um erro ao dividir por zero', () => {
        expect(() => {
        calculadora.dividir(8, 0);
        }).toThrow('Divisão por zero não permitida');
    });
    test('Divisão com numerador zero deve retornar zero', () => {
        expect(calculadora.dividir(0, 5)).toBe(0);
    });
    test('Subtração resultando em número negativo deve ser correta', () => {
        expect(calculadora.subtrair(2, 5)).toBe(-3);
    });
    test('Área do retângulo deve ser calculada corretamente', () => {
        expect(calculadora.areaRetangulo(4, 5)).toBe(20);
    });
    test('Área do círculo deve ser calculada corretamente', () => {
        expect(calculadora.areaCirculo(3)).toBeCloseTo(28.27, 2);
    });
    test('Área do triângulo deve ser calculada corretamente', () => {
        expect(calculadora.areaTriangulo(4, 5)).toBe(10);
    });
});