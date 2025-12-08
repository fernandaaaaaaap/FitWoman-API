Documentación API - Entrenamientos
API para gestionar entrenamientos y fotos.

Servidor
El servidor corre en: http://localhost:3000 y la url de Render es: https://fitwoman-api.onrender.com


1)Create entrenamiento
metodo POST
URL:http://localhost:3000/api/entrenamientos
JSON: 
{
  "nombre": "Leg Day",
  "categoria": "Strength",
  "descripcion": "Complete leg workout",
  "duracionMinutos": 45,
  "grupoMuscular": "Legs",
  "notas": "Focus on glutes"
}

2) Read all
   Metodo GET
   URL: http://localhost:3000/api/entrenamientos
   ( no tiene body su respuesta esperada es success)

   3) Read one por medio de un ID
      Metodo: GET
      URL: http://localhost:3000/api/entrenamientos/{ID}
      body: niguno

      4) UPDATE
         metodo: PUT
         URL:http://localhost:3000/api/entrenamientos/{ID}
         Body:
         {
  "nombre": "Leg Day - UPDATED",
  "duracionMinutos": 60
}

5) DELETE
   URL: http://localhost:3000/api/entrenamientos/{ID}
   body ninguno.


   FOTOS PROGRESO:

   1)CREATE
   Metodo: POST
   URL: http://localhost:3000/api/fotos
   body:
   {
  "rutaImagen": "data:image/jpeg;base64,/9j/4AAQSkZJRg...",
  "mes": "January 2025",
  "peso": 65.5,
  "categoria": "Front View",
  "notas": "First progress photo"
}

2) READ ALL
   Metodo: GET
   URL: http://localhost:3000/api/fotos
   body: ninguno

   3) READ ONE

Método: GET
URL: http://localhost:3000/api/fotos/{ID}
Body: Ninguno

   4) UPDATE
      Metodo: PUT
      URL: http://localhost:3000/api/fotos/{ID}
      body:

      {
  "mes": "February 2025",
  "peso": 64.0
}

5) DELETE
   URL: http://localhost:3000/api/fotos/{ID}





   adjunto evidencia de una prueba:
   ![WhatsApp Image 2025-12-07 at 6 09 06 PM](https://github.com/user-attachments/assets/2df9b9fa-8ccb-42c8-b191-8504a5b75b83)

    <img width="552" height="370" alt="image" src="https://github.com/user-attachments/assets/98adc952-dc9e-4184-9795-2e0c17225c18" />






