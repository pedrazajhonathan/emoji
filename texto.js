//manejo de errores y crear promesa

let promesa = new Promise((resolve, reject) => {
    resolve({
        name: "jhonathan",
        old : 45,
        height : 1.75,
        id: 1
    })

    

    reject(new Error("el usuario no se encuentra disponible"))
})



//funcion asyncrona

async function get_user() {
    try {
        let promesa_one = await promesa
        console.log(promesa_one)
    } catch (error) {
        console.error(error)
    }
}

get_user()