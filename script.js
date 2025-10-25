const form = document.getElementById('cadastroForm');
const inputs = form.elements;

// Restaurar dados salvos
window.addEventListener('DOMContentLoaded', () => {
  const dadosSalvos = JSON.parse(localStorage.getItem('cadastro'));
  if (dadosSalvos) {
    for (let campo in dadosSalvos) {
      if (inputs[campo]) {
        inputs[campo].value = dadosSalvos[campo];
      }
    }
  }
});

// Buscar endereço pelo CEP
inputs.cep.addEventListener('blur', async () => {
  const cep = inputs.cep.value.trim();
  if (cep.length === 8) {
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const dados = await resposta.json();
      if (!dados.erro) {
        inputs.rua.value = dados.logradouro;
        inputs.bairro.value = dados.bairro;
        inputs.cidade.value = dados.localidade;
        inputs.estado.value = dados.uf;
      } else {
        alert('CEP não encontrado!');
      }
    } catch (erro) {
      alert('Erro ao buscar o CEP.');
    }
  }
});

// Salvar dados no localStorage
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const dados = {};
  for (let input of form.elements) {
    if (input.name) {
      dados[input.name] = input.value;
    }
  }
  localStorage.setItem('cadastro', JSON.stringify(dados));
  alert('Dados salvos com sucesso!');
});