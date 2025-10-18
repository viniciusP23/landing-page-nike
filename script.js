const tenisVerde = document.querySelector(".verde")
const tenisAzul = document.querySelector(".azul")
const tenisRoxo = document.querySelector(".roxo")
const tenisBig = document.querySelector(".img-tenis")
const number = document.querySelector(".number")
const textCard = document.querySelector(".text-card")
const textBuy = document.querySelector(".text-buy")


tenisAzul.addEventListener("click", () => {
  textBuy.innerHTML = "R$ 250.90"
  textCard.innerHTML = 'Nike Tiempo Legend 7'
  changeShoe("./img/tenis5.png", "#99c3d4")
})

tenisRoxo.addEventListener("click", () => {
  textBuy.innerHTML = "R$ 178.90"
  textCard.innerHTML = ' Nike Air Zoom Structure 20'
  changeShoe("./img/pngegg (2).png", "#dfc8f5")
})

tenisVerde.addEventListener("click", () => {
  textBuy.innerHTML = "R$ 190.90"
  textCard.innerHTML = ' Nike Air Zoom Structure 20'
  changeShoe("./img/tenis2.png", "#cdd8b6ff")
})


function changeShoe(src, color) {
  tenisBig.style.opacity = 0
  tenisBig.style.transform = "scale(0.95)"

  setTimeout(() => {
    tenisBig.src = src
    number.style.color = color

    tenisBig.style.opacity = 1
    tenisBig.style.opacity = "scale(1)"
  }, 300)
}


