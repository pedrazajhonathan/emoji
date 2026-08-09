let texto = "amorr este mensaje es solo un pequeño troso de todo lo que siento por ti, porque desde que te conoci aprendi lo que es el amor verdadero❤ y me gusta, y si Dios lo permite pues quisiera algun dia formar una familia👶 y tener hijos contigo, porque te amo mucho❤, tambien quisiera verte cuando te gradues, verte triunfar en la vida, porque todo eso te lo mereces y hasta mass, espero que te gute, lo hice con todo el cariño del mundo. ATT. jhonathan pedraza😎. TE AMOOOOOOOOO."

let speed = 100
let h1 = document.getElementById("mensaje")
let i = 0

let botom = document.getElementById("button")

function amar(){
    botom.classList.add("hola")
    setTimeout(() => {
    setInterval(() => {
        if(i < texto.length){
            h1.textContent += texto.charAt(i)
            i++
        }
    }, speed);
}, 2000);
}