Documentación API - Entrenamientos
API para gestionar entrenamientos y fotos.

Servidor
El servidor corre en: http://localhost:3000

ENTRENAMIENTOS
Obtener todos los entrenamientos
OBTENER http://localhost:3000/api/entrenamientos

Crear entrenamiento
EXPONER http://localhost:3000/api/entrenamientos

JSON:

{
  "nombre": "Rutina de Piernas",
  "descripcion": "Entrenamiento completo de piernas",
  "categoria": "Fuerza",
  "duracionMinutos": 45,
  "grupoMuscular": "Piernas"
}
Actualizar entrenamiento
PONER http://localhost:3000/api/entrenamientos/595162df

JSON:

{
  "nombre": "Rutina de Pecho Avanzada",
  "descripcion": "Entrenamiento modificado",
  "categoria": "Fuerza",
  "duracionMinutos": 75,
  "grupoMuscular": "Pecho"
}
Eliminar entrenamiento
BORRAR http://localhost:3000/api/entrenamientos/595162df

FOTOS
Crear foto
EXPONER http://localhost:3000/api/fotos

JSON:

{
  "url": "https://ejemplo.com/foto.jpg",
  "descripcion": "Foto de entrenamiento",
  "entrenamientoId": "595162df"
}
Notas
Cambiar por el ID real del entrenamiento595162df
Para POST y PUT usar Body → raw → JSON en Postman
