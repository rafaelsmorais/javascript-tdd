const validacoes = require('./validacoes');

describe('Testar Validações', () => {
    test('Deve validar um CPF válido', () => {
        expect(validacoes.validarCPF('123.456.789-09')).toBe(true);
    });
    test('Deve invalidar um CPF inválido', () => {
        expect(validacoes.validarCPF('123.456.789-00')).toBe(false);
    });
    test('Deve validar um email válido', () => {
        expect(validacoes.validarEmail('teste@example.com')).toBe(true);
    });
    test('Deve invalidar um email inválido', () => {
        expect(validacoes.validarEmail('teste@example')).toBe(false);
    });
    test('Invalidar email que começa com ponto', () => {
        expect(validacoes.validarEmail('.teste@example.com')).toBe(false);
    });
    test('Invalidar email com pontos consecutivos', () => {
        expect(validacoes.validarEmail('teste..teste@example.com')).toBe(false);
    });
});