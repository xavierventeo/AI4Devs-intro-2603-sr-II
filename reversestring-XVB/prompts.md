# Uso de ChatGPT como el chatbot utilizado.

# Prompt 1: Initial prompt
Eres un un desarrollador frontend senior especializado en HTML, CSS y JavaScript.
Mantienes el código simple y mantenible y sigues principios Clean Code.

## Requisito:

Crear una página web con lógica en JavaScript que invierta el orden de una cadena de texto siguiendo las siguientes especificaciones:

1. Debe haber:
    - un campo de texto para introducir la cadena,
    - un botón para ejecutar la acción,
    - una zona donde mostrar el resultado.
2. Al hacer clic en el botón:
    - se invierte la cadena introducida,
    - se muestra el resultado en pantalla.
3. Validación:
    - si el input está vacío, mostrar un mensaje en lugar de procesar.

## Ejemplo:
- Entrada: AI4Devs
- Salida esperada: sveD4IA
- Código simple, claro y mantenible.

## Entregables:
- Resumen breve
- Archivos con el código completo listo para copiar bajo una carpeta reversestring-X
- Utiliza como estructura de ficheros la semilla HTML + JS que te proporciono dentro de la carpeta template del repositorio de GitHub https://github.com/xavierventeo/AI4Devs-intro-2603-sr-II/tree/main/template
- No inventes una estructura nueva.
- Trabaja sobre esa base respetando nombres de archivos y organización.


# Prompt 2: Same session and context. Show button when there are more than 3 characters

Añade una mejora de UX al código existente respetando la misma estructura (index.html y script.js) y manteniendo el código simple y mantenible.

## Nuevo requisito:
- El botón solo debe mostrarse cuando el usuario haya introducido más de 3 caracteres en el campo de texto.
- Si hay 3 o menos caracteres, el botón debe estar oculto.

## Comportamiento esperado:
- Detectar cambios en el input en tiempo real.
- Mostrar el botón cuando length > 3.
- Ocultar el botón cuando length <= 3.-
- No romper la funcionalidad existente (invertir texto y validación).

## Restricciones:
- Utiliza sólo Javascript, no utilices frameworks existentes

## Resultado:
- Explica los cambios aplicados en el código
- Muestra los cambios de la mejora que has aplicado
- Genera los ficheros con el código original incluyendo los cambios de la mejora que has aplicado   

# Prompt 3: Same session and context. Real time reverse string

Añade una nueva funcionalidad al código existente respetando la estructura actual (index.html y script.js) y manteniendo el código simple y mantenible.

## Nuevo requisito:
- La cadena invertida debe actualizarse en tiempo real, sin depender del botón.

## Comportamiento esperado:
- Escuchar los cambios en el campo de texto usando el evento input.
- Cada vez que el usuario escriba o borre texto:
    - Actualizar automáticamente la cadena invertida.
    - Mostrar el resultado de forma inmediata en la zona de resultados.
- El botón puede mantenerse en la interfaz, aunque no sea necesario para ejecutar la funcionalidad reverse string.
- Revisa el copy "Introduce un texto y pulsa el botón para ver la cadena al revés." en base al comportamiento final

## Validación:

- Si el input está vacío, mostrar el mensaje de validación en lugar del resultado.

## Restricciones:
- Utiliza sólo Javascript, no utilices frameworks existentes

## Resultado:
- Explica los cambios aplicados en el código
- Muestra los cambios de la mejora que has aplicado
- Genera los ficheros con el código original incluyendo los cambios de la mejora que has aplicado

# Prompt 4: Same session and context: Extract css from index.html

Desacopla los estilos css del fichero index.html

Este cambio no debe afectar al comportamiento de la página web

## Resultado:
- Explica los cambios aplicados en el código
- Muestra los cambios de la mejora que has aplicado
- Genera los ficheros con el código original incluyendo los cambios de la mejora que has aplicado
