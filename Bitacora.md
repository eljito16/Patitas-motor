# Bitácora - Patitas

## Diagrama de nodos

    cabeza
      |
      v
    [ Vacunación 02/02 | siguiente ] --> [ Control de peso 15/03 | siguiente ] --> [ Limpieza dental 20/05 | siguiente ] --> null

--------

## Enlace perdido

Asigné `null` al siguiente del primer nodo:

    cabeza
      |
      v
    [ Vacunación 02/02 | siguiente ] --> null

    [ Control de peso ] --> [ Limpieza dental ] --> null   (nadie los apunta)

- Qué ocurre: el recorrido imprime solo la vacunación y termina.
- Por qué: el `while` avanza con `actual = actual.siguiente`. Al llegar al primer nodo, su siguiente es `null`, la condición `actual !== null` se vuelve falsa y el ciclo se detiene.
- Los otros dos nodos siguen existiendo en memoria, pero ya no hay forma de llegar a ellos desde `cabeza`. Es lo que le pasa a la directora cuando alguien saca una hoja de la carpeta.

--------

## Problemas y decisiones

- La dueña pide recorrer sin índices ni arreglos: usé solo `while` y `siguiente`.
- El costo se calcula con un segundo recorrido, partiendo otra vez de `cabeza`.
- Resultado esperado: costo total $ 275.000 (85.000 + 40.000 + 150.000).

--------


## Ayuda de la IA

-  me ayudo a crear las constantes en nodos.js ademas de solucionar un error en el while de nodos.
