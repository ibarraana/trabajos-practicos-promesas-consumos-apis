// Funcion con asinc y await para manejar promesas

async function obtenerUsuariosAsync() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users')

    if (!response.ok) 
      throw new Error("Error en la petición: " + response.status)    
    
    let users = await response.json()
    
    let devolucion = ""

    for(let user of users) 
        devolucion += user.name + "\n"
    
    return devolucion   
  } catch (error) {
    console.error("Error: ", error.message)
  }
}

obtenerUsuariosAsync()
