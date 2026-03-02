# Sistema de alertas por "JOSE AROCHA" Alep Red.


## Como usar:

1 - Agregar el contenedor que servira para mostrar el elemento de alerta.

<div id="toast-container" class="toast-container"></div>

recomendacion: agregarlo al inicio de la pagina despues de la etiqueta <body>.


2 - Incluya los archivos alerts.css y alerts.js a la pagina principal de su proyecto.


3 - Para activar una alerta llame a la constante Toast para acceder a sus metodos de alerta, ejemplo:

Toast.show('message', { type: 'ios', status: 'success' })


## Configuraciones 

 - message: El mensaje que se enviara a la alerta.

 - type: El tipo/estilo de alerta que se va a mostrar, hay 2 ios y android.

 - status: Define el color que tendra la alerta hay 4 opciones (success, error, warning, info)

 - duration: define el tiempo que va a durar la alerta en milisegundos.