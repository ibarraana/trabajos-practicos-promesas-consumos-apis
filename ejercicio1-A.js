// Funcion cno then() y catch() para manejar promesas

// Profe: Las cosas la extraje de la guia como ayuda, la misma pagina del servidor de JSONPlaceHolder 
// da una guia informativa
// Dejo el link aqui: https://jsonplaceholder.typicode.com/guide/

// Función que obtiene usuarios desde una API
function obtenerUsuarios() {

    // fetch realiza una petición GET a la URL indicada
    return fetch('https://jsonplaceholder.typicode.com/users')

    // Cuando llega la respuesta del servidor
    .then((response) => {

        // Verificamos si la respuesta fue correcta (200, 201, etc.)
        if (!response.ok)

            // Si hubo error lanzamos una excepción
            throw new Error('Error: ' + response.status)

        // Convertimos la respuesta a JSON
        return response.json()
    })

    // Aquí ya tenemos el JSON convertido a objeto JavaScript
    .then((json) => {

        // Variable donde guardaremos los nombres
        let devolucion = ""

        // Recorremos todos los usuarios recibidos
        for(const usuario of json) {

            // Agregamos cada nombre y un salto de línea
            devolucion += usuario.name + "\n"
        }

        // Retornamos el texto completo
        return devolucion
    })

    // Si ocurre algún error en cualquier paso anterior
    .catch((error) => {

        // Retornamos el mensaje de error
        return 'Error: ' + error.message
    });
}

// Llamamos a la función
obtenerUsuarios()

// Cuando la función termine mostramos el resultado
.then((resultado) => {

    console.log(resultado)
})