// Función con async y await para manejar promesas

async function obtenerDatosSimultaneosAsync() {

    try {

        // Ejecuta ambas peticiones al mismo tiempo
        let [responseTodos, responsePosts] =
            await Promise.all([

                fetch('https://jsonplaceholder.typicode.com/todos'),
                fetch('https://jsonplaceholder.typicode.com/posts')

            ])

        // Verificamos las respuestas
        if (!responseTodos.ok)
            throw new Error(
                'Error en tareas: ' +
                responseTodos.status
            )

        if (!responsePosts.ok)
            throw new Error(
                'Error en publicaciones: ' +
                responsePosts.status
            )

        // Convertimos ambas respuestas a JSON
        let [todos, posts] =
            await Promise.all([

                responseTodos.json(),
                responsePosts.json()

            ])

        let devolucion = ""

        devolucion += "Cantidad de tareas: " + todos.length + "\n"
        devolucion += "Cantidad de publicaciones: " + posts.length

        return devolucion

    }
    catch (error) {

        return 'Error: ' + error.message
    }
}

// Ejecutamos la función
obtenerDatosSimultaneosAsync()

.then((resultado) => {

    console.log(resultado)
})