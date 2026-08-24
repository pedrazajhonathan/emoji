let pregunta_info = document.getElementById("pregunta")
let father = document.getElementById("father")
let title = document.getElementById("title")
let array = []
let botom_1 = document.getElementById("botom_1")
let botom_2 = document.getElementById("botom_2")
let botom_3 = document.getElementById("botom_3")
let botom_4 = document.getElementById("botom_4")
let i = 0
let respuesta_total
let botom_total
let objeto
let container = document.getElementById("container")

async function get_data() {
    try {
        let api = await fetch("data.json")
        let api_lista = await api.json()
        array = api_lista
        console.log(array)
        if(i < 5){
            objeto = array[i]
            console.log(array)
            pregunta_info.textContent = objeto.pregunta
            botom_total = [botom_1, botom_2, botom_3,botom_4]
            respuesta_total = [objeto.respuesta_1,objeto.respuesta_2,objeto.respuesta_3,objeto.respuesta_4]
            botom_1.textContent = respuesta_total[0]
            botom_2.textContent = respuesta_total[1]
            botom_3.textContent = respuesta_total[2]
            botom_4.textContent = respuesta_total[3]
            i++
        }else{
            container.classList.add("aparecer")
        }
    } catch (error) {
        console.log(error)
    }
}

get_data()

function run(i){
    let p = document.createElement("p")
    p.textContent = `${objeto.pregunta}: ${respuesta_total[i]} `
    father.appendChild(p)
    get_data()
}


