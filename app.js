// Importamos express
import express from "express"

// Creamos la instancia de nuestro servidor
const app = express()

// Middelware, esto sirve para decirle a nuestro servidor que los datos los convierta en =>
// JSON 
app.use(express.json());

// Mi BBDD simulada
const usuarios = [
    {
        id: 1,
        nombre: "Derek",
    },
    {
        id: 2,
        nombre: "Carlos",
    },
    {
        id: 3,
        nombre: "Javier",
    },
]
// Creamos la ruta con delete para borrar un usuario
app.delete("/usuarios/:id",(req,res)=>{

    const userId = parseInt(req.params.id);
    const userIndex = usuarios.findIndex((user=> user.id === userId))

    if (userIndex !== -1) {
        // splice hace => vete a la posición userIndex y elimina 1 elemento
        usuarios.splice(userIndex,1)
        // respondemos
        res.json({mensaje: "Usuario eliminado con exito"})
    } else {
        res.status(404).json({error: "Usuario no encontrado"})
    }
})
// Creamos ruta get para mostrar usuario dependiendo del id
app.get("/usuarios/:id", (req,res)=>{
    // pasamos a numeros los parametros 
    const userId = parseInt(req.params.id)
    const usuario = usuarios.find((user => user.id === userId))
    // mostramos el id segun lo que elija el usuario
    // ej => http://localhost:3001/usuarios/3
    // {"id":3,"nombre":"Javier"}
    res.json(usuario);
})

// Creamos la ruta get para el saludo
app.get("/saludo", (req,res) => {
    res.send("<h1>Hola, desde Express</h1>")
})

// Creamos la ruta get de mis usuarios
app.get("/usuarios", (req,res)=>{
    // Convertimos todo ese array en un json
    res.json(usuarios)
})


// Cremamos ruta con post para crear un nuevo usuario
app.post("/usuarios",(req,res)=>{
    const newUser = {
        id: usuarios.length + 1,
        nombre: req.body.nombre
    }
    usuarios.push(newUser);
    res.json(newUser);
})

// Creamos ruta con put para actualizar el usuario
app.put("/usuarios/:id",(req,res)=>{

   const userId = parseInt(req.params.id);
   const userIndex = usuarios.findIndex((user=> user.id === userId))
   // devuelve -1 si no centro nada 
   if (userIndex !== -1) {
    // actualizamos el nombre 
    usuarios[userIndex].nombre = req.body.nombre
    // damos la repsuesta al usuario
    res.json(usuarios[userIndex])
   } else {
    res.status(404).json({error: "Usuario no encontrado"})
   }
})


// Ponemos a escuchar nuestro servidor
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Escuchando de nuevo en http://localhost:3001`);
})

