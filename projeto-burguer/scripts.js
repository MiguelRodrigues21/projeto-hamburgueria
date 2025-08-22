const list = document.querySelector("ul")
const BotaoMostrarTudo = document.querySelector('#botao-ForEach')
const Botaodesconto = document.querySelector("#botao-map")
const botaoReduce = document.querySelector("#botao-reduce")
const boataofilter = document.querySelector("#botao-filter")

function formatarMoeda(valor) {
  const valorFormatado = valor.toLocaleString('pt-br', { style: 'currency', currency: 'BRL' });
  return valorFormatado
}


function mostrarTudo(productsArray) {
  let myLi = " "
  productsArray.forEach(products => {
    myLi += `
    <li>
        <img src=${products.src}>
        <p>${products.name}</p>
         <p> ${formatarMoeda(products.price)}</p>
    </li>
    ` }); list.innerHTML = myLi
}

function desconto() {
  const botaocupom = menuOptions.map((product) => ({
    ...product, // Spread Operator ( esparrama meu produto completo) não preciso ficar repetindo
    price: product.price * 0.9,

  }))
  mostrarTudo(botaocupom)
}

function somarTudo() {
  const valorTotal = menuOptions.reduce(
    (acumulador, valorAtual) => acumulador + valorAtual.price,
    0
  );

  list.innerHTML = `<li><p>Valor total:  ${formatarMoeda(valorTotal)}</p></li>`;
}

function filtrar() {
  const veganos = menuOptions.filter((tipo) => tipo.vegan === true)
  mostrarTudo(veganos);
}

boataofilter.addEventListener("click", filtrar)
botaoReduce.addEventListener("click", somarTudo)
BotaoMostrarTudo.addEventListener("click", () => mostrarTudo(menuOptions));
Botaodesconto.addEventListener("click", desconto);







