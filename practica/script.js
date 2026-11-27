let nombre_info = document.getElementById("nombre")
let marca_info = document.getElementById("marca")
let precio_info = document.getElementById("precio")
let color_info = document.getElementById("color")
let año_info = document.getElementById("año")
let transmision_info = document.getElementById("transmision")
let kilometraje_info = document.getElementById("kilometraje")
let seccion = document.getElementById("seccion_one")
let img_info = document.getElementById("image")
let container = document.getElementById("container")

async function get_data(){
    try {
        let data = await fetch("data.json")
        let data_list = await data.json()
        console.log(data_list)
        print_data(data_list)
    } catch (error) {
        console.log(error)
    }
}
get_data()

function print_data(data){
    data.forEach(objeto => {
        let div = document.createElement("div")
        div.classList.add("hijo")
        
        let img = document.createElement("img")
        img.src = objeto.img

        let h1 = document.createElement("h1")
        h1.textContent = objeto.nombre

        let p = document.createElement("p")
        p.textContent = `precio:${objeto.precio}`

        div.appendChild(img)
        div.appendChild(h1)
        div.appendChild(p)
        seccion.appendChild(div)

        div.addEventListener("click", () => {

            container.classList.add("hola")

            nombre_info.textContent = objeto.nombre
            marca_info.textContent = objeto.marca
            precio_info.textContent = objeto.precio
            color_info.textContent = objeto.color
            año_info.textContent = objeto.año
            transmision_info.textContent = objeto.transmision
            kilometraje_info.textContent = objeto.kilometraje
            img_info.src = objeto.img
        })
    });
}

function leave(){
    container.classList.remove("hola")
}



