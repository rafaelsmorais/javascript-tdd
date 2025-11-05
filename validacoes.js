const validarCPF = (cpf) => {
    cpf = cpf.replace(/[^\d]+/g, ''); // remove pontos e traços

    if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) return false; // evita CPFs com todos os dígitos iguais

    let soma = 0;
    for (const index in cpf) {
        const i = Number(index);
        if (i >= 9) break;
        soma += parseInt(cpf[i]) * (10 - i);
    }
    let resto = 11 - (soma % 11);
    if (resto >= 10) resto = 0;
    if (resto !== parseInt(cpf[9])) return false;

    soma = 0;
    for (let i = 0; i < 10; i++) soma += parseInt(cpf[i]) * (11 - i);
    resto = 11 - (soma % 11);
    if (resto >= 10) resto = 0;
    if (resto !== parseInt(cpf[10])) return false;

    return true;
};

const validarEmail = (email) => {
    return /^[\w.-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,}$/.test(email)
        && !/\.{2,}/.test(email)       
        && !/^[._%+-]|[._%+-]@/.test(email);;
};

module.exports = {
    validarCPF,
    validarEmail,
};