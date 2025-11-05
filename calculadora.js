const somar = (a, b) => a + b;

const subtrair = (a, b) => a - b;

const multiplicar = (a, b) => a * b;

const dividir = (a, b) => {
  if (b === 0) {
    throw new Error('Divisão por zero não permitida');
  }
  return a / b;
};

const areaRetangulo = (largura, altura) => largura * altura;

const areaCirculo = (raio) => Math.PI * raio * raio;

const areaTriangulo = (base, altura) => (base * altura) / 2;

module.exports = {
    somar,
    subtrair,
    multiplicar,
    dividir,
    areaRetangulo,
    areaCirculo,
    areaTriangulo,
};