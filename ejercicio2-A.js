function obtenerEstadisticasUsuario() {
    return fetch('https://jsonplaceholder.typicode.com/users/3')
        .then((response) => {
        return response.json();
    })
    .then((json) => 
        console.log(json)
    )   
}



obtenerEstadisticasUsuario().then((resultado) => {
    console.log(resultado)
})


// Falta completar aun