// Funcion cno then() y catch() para manejar promesas

// Profe: Las cosas la extraje de la guia como ayuda, la misma pagina del servidor de JSONPlaceHolder 
// da una guia informativa
// Dejo el link aqui: https://jsonplaceholder.typicode.com/guide/

function obtenerUsuarios() {
    
    return fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {

        if (!response.ok) 
            throw new Error('Error: ' + response.status)

        return response.json()
    })
    .then((json) => {
        let devolucion = ""

        for(const usuario of json) {
            devolucion += usuario.name + "\n"
        }

        return devolucion     
    })
    .catch((error) => {
        return 'Error: ' + error.message
    });
}

obtenerUsuarios().then((resultado) => {
    console.log(resultado)
})
