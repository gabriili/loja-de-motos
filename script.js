// Lista de produtos
const produtos = [
  { id: 1, nome: "Amortecedor", preco: 350, imagem: "amortecedor.png" },
  { id: 2, nome: "Capacete", preco: 500, imagem: "capacete.png" },
  { id: 3, nome: "Pneu", preco: 800, imagem: "pneu.png" },
  { id: 4, nome: "Farol", preco: 250, imagem: "farol.png" },
  { id: 5, nome: "Kit Motor", preco: 1200, imagem: "motor.png" }
]

// Carrinho
let carrinho = []

// Mostrar produtos
function mostraProdutos() {
  const div = document.querySelector("#produtos")
  div.innerHTML = ""
  produtos.forEach(p => {
    const card = document.createElement("div")
    card.className = "card-produto"
    card.innerHTML = `
      <img src="${p.imagem}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p>R$ ${p.preco.toFixed(2).replace('.', ',')}</p>
      <button>Adicionar</button>
    `
    card.querySelector("button").addEventListener("click", () => addCarrinho(p))
    div.appendChild(card)
  })
}

// Adicionar ao carrinho
function addCarrinho(produto) {
  const itemExistente = carrinho.find(i => i.id === produto.id)
  if (itemExistente) {
    itemExistente.quantidade += 1
  } else {
    carrinho.push({ ...produto, quantidade: 1 })
  }
  atualizaCarrinho()
}

// Atualizar carrinho
function atualizaCarrinho() {
  const lista = document.querySelector("#lista-carrinho")
  lista.innerHTML = ""
  let total = 0

  carrinho.forEach((item, i) => {
    const subtotal = item.preco * item.quantidade
    total += subtotal
    const li = document.createElement("li")
    li.innerHTML = `
      ${item.nome} (x${item.quantidade}) - R$ ${subtotal.toFixed(2).replace('.', ',')}
      <button class="remover">❌</button>
    `
    li.querySelector(".remover").addEventListener("click", () => removeItem(i))
    lista.appendChild(li)
  })

  document.querySelector("#total").innerText = `Total: R$ ${total.toFixed(2).replace('.', ',')}`
  document.querySelector("#final").innerText = `Total com frete: R$ ${total.toFixed(2).replace('.', ',')}`
}

// Remover item
function removeItem(index) {
  carrinho.splice(index, 1)
  atualizaCarrinho()
}

// Calcular frete simples
function calcularFrete(cep) {
  // Exemplo: base fixa + taxa por região
  let base = 30
  let taxa = cep.startsWith("49") ? 20 : 50 // CEP de Sergipe mais barato
  return base + taxa
}

// Evento de cálculo de frete
document.querySelector("#btn-frete").addEventListener("click", () => {
  const cep = document.querySelector("#cep").value
  const frete = calcularFrete(cep)

  let total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0)
  document.querySelector("#frete").innerText = `Frete: R$ ${frete.toFixed(2).replace('.', ',')}`
  document.querySelector("#final").innerText = `Total com frete: R$ ${(total + frete).toFixed(2).replace('.', ',')}`
})

// Inicialização
mostraProdutos()
atualizaCarrinho()
