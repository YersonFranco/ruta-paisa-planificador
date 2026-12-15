# Ruta Paisa — Planificador de viajes v1.0

Planificador académico en JavaScript/Node.js para una red de 20 estaciones de Medellín. Combina un índice BST por código, una red como grafo, búsqueda BFS de rutas con menos paradas, consultas de cierres, análisis de estaciones críticas y validación de un plan de mantenimiento. Los retos 9 y 10 añaden herramientas para simular entrevistas: detección de cobros duplicados, ventana de mayor demanda y estaciones más usadas.

## Requisitos y ejecución

Requiere Node.js 18 o superior. No utiliza dependencias externas.

```bash
node src/planificador.js 10 59
node src/planificador.js 29 70 --cerradas 56
node src/planificador.js --listado
node src/planificador.js --rango 10 30
node src/planificador.js --criticas
node src/planificador.js --mantenimiento
node pruebas/todo.js
```

La primera consulta debe mostrar 7 paradas, pasando por el tranvía, e indicar los transbordos en Hospital y Estadio. Un cierre se pasa como códigos separados por coma. Si no hay viaje posible, el planificador lo informa. `--listado` muestra el recorrido inorden del BST; `--rango` devuelve los códigos dentro del intervalo; `--criticas` informa cuántos componentes aparecen al cerrar cada estación; `--mantenimiento` informa el ciclo detectado y el orden válido tras corregirlo.

## Organización

```text
src/
├── estructuras/    # árboles, cola, grafos
├── dominio/        # estaciones, índice, red, lógica del planificador
├── retos/          # ejercicios de entrevista y mantenimiento
└── planificador.js # interfaz de terminal
pruebas/todo.js     # verificación integrada normal y de casos borde
bitacora.md         # árboles, trazas, mediciones y resumen de los retos
sustentacion.md     # guion de exposición de cinco minutos
```

## Decisiones técnicas

| Problema | Estructura/algoritmo elegido | Alternativa descartada | Complejidad | Justificación |
| --- | --- | --- | --- | --- |
| Validar una estación por código | BST `ArbolBusqueda` | Recorrido lineal del arreglo, O(n) | O(h), promedio O(log n), peor O(n) | Aprovecha el orden; el caso de códigos insertados en orden se mide y se documenta. |
| Listar o consultar códigos en rango | Inorden y `rango` con poda | Recorrer todas las estaciones para cada consulta | Inorden O(n); rango O(h+k) | Produce orden ascendente y omite subárboles que no pueden contener resultados. |
| Representar estaciones compartidas y conexiones alternativas | Grafo no dirigido con lista de adyacencia | Árbol, que da un único padre, o matriz O(V²) | Almacenamiento O(V+E) | Caribe y San Antonio pertenecen a más de una línea; el grafo representa esas relaciones. |
| Ruta con menos paradas | BFS, cola, Set de visitados y Map de padres | DFS, que no garantiza el camino mínimo | O(V+E) tiempo, O(V) memoria | En un grafo sin pesos, BFS visita por niveles y reconstruye el camino mínimo. |
| Cierres de estaciones | Set de códigos cerrados | Eliminar nodos y reconstruir la red | Consulta promedio O(1) por código; exploración O(V+E) | Permite simular cierres sin modificar la red base. |
| Detectar cobros duplicados | Set de clave tarjeta-estación-minuto | Comparar cada par de validaciones | O(n) esperado, O(n) memoria | Detecta repeticiones exactas en una pasada y permite sumar solo el cobro extra. |
| Hallar la hora pico en k minutos consecutivos | Ventana deslizante | Recalcular cada ventana, O(nk) | O(n) tiempo, O(1) memoria | Al avanzar se resta el dato que sale y se suma el que entra. |
| Contar las estaciones más usadas | Map de frecuencias y orden de entradas | Conteos repetidos por estación | O(n+s log s), s estaciones distintas | Se recorren las validaciones una vez; se ordena el pequeño conjunto de estaciones. |
| Plan de obras con prerrequisitos | Grafo dirigido, DFS y orden topológico | Elegir tareas manualmente sin detectar ciclos | O(V+E) | Los estados de DFS detectan una dependencia circular y el postorden invertido genera un orden válido. |

## Retos y verificación

La bitácora contiene los dibujos del BST, predicciones de recorridos, análisis de cierres, evaluación de la red, datos de las entrevistas simuladas y el resumen de cada MiniReto. `node pruebas/todo.js` informa `OK` o `FALLA` para las funcionalidades del planificador y sus casos borde. También se pueden ejecutar las pruebas individuales en `pruebas/`.

La implementación es JavaScript, aunque algunos enunciados del PDF mencionan PSeInt. Los algoritmos y estructuras se implementan sin librerías externas.
