// Funcion cno then() y catch() para manejar promesas

// Las cosas la extraje de la guia como ayuda, la misma pagina de JSONPlaceHolder da una guia informativa
// Dejo el link aqui: https://jsonplaceholder.typicode.com/guide/

function obtenerUsuarios() {
    return fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {

        if (!response.ok) 
            throw new Error('Error: ' + response.status)

        return response.json()
    })
    .then((json) => {
        let devolucion = json.map((usuarios) => usuarios.name).join(', ')
        return devolucion     
    })
    .catch((error) => {
        return 'Error: ' + error.message
    });
}

obtenerUsuarios().then((resultado) => {
    console.log(resultado)
})
