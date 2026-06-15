// Función con then() y catch() para manejar promesas

function obtenerDatosSimultaneos() {

    // Ejecuta ambas peticiones al mismo tiempo
    return Promise.all([

        fetch('https://jsonplaceholder.typicode.com/todos'),
        fetch('https://jsonplaceholder.typicode.com/posts')

    ])

    // Cuando llegan ambas respuestas
    .then(([responseTodos, responsePosts]) => {

        // Verificamos que ambas respuestas sean correctas
        if (!responseTodos.ok)
            throw new Error('Error en tareas: ' + responseTodos.status)

        if (!responsePosts.ok)
            throw new Error('Error en publicaciones: ' + responsePosts.status)

        // Convertimos ambas respuestas a JSON
        return Promise.all([
            responseTodos.json(),
            responsePosts.json()
        ])
    })

    // Aquí ya tenemos los datos convertidos a objetos JavaScript
    .then(([todos, posts]) => {

        let devolucion = ""

        devolucion += "Cantidad de tareas: " + todos.length + "\n"
        devolucion += "Cantidad de publicaciones: " + posts.length

        return devolucion
    })

    // Si ocurre algún error
    .catch((error) => {

        return 'Error: ' + error.message
    })
}

// Ejecutamos la función
obtenerDatosSimultaneos()

.then((resultado) => {

    console.log(resultado)
})