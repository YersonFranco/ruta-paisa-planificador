# Bitácora — Ruta Paisa

## MiniReto 1 — Árbol jerárquico de la red

El árbol general representa Red Ruta Paisa → líneas A, B y K → estaciones por línea → servicios. San Antonio (50) aparece en A y B, Caribe (30) en A y K. El árbol contiene dos nodos distintos por cada estación compartida: en una jerarquía un nodo solo puede tener un padre. En el grafo posterior, una sola estación podrá conectar a varias líneas.

```text
Red Ruta Paisa
├─ Línea A (12 apariciones)
│  └─ ... estaciones; San Antonio (50) → Bicicletas públicas, Ascensor
│      Poblado (70) → Parqueadero
├─ Línea B (6 apariciones; San Antonio se repite)
└─ Línea K (4 apariciones; Caribe se repite)
```

Contadores recursivos: 29 nodos (raíz, tres líneas, 22 apariciones de estaciones y tres servicios), 23 hojas y altura 4 niveles contando la raíz. De las 22 apariciones, San Antonio y Poblado tienen servicios hijos; quedan 20 hojas de estación y tres hojas de servicio.

## MiniReto 2 — Índice de estaciones BST

`ArbolBusqueda` inserta iterativamente los 20 registros en el orden exacto del PDF. Si se intenta insertar un código duplicado, devuelve `false` y conserva el primer registro; cada estación tiene un único código. `buscar` devuelve `{ estacion, comparaciones }`; si no existe, estación es `null`.

```text
50 San Antonio
├─L 30 Caribe
│  ├─L 20 Bello
│  │  ├─L 10 Niquía
│  │  └─R 25 Acevedo
│  │     └─R 27 Andalucía
│  │        └─R 29 Santo Domingo
│  └─R 40 Hospital
│     ├─L 35 Universidad
│     └─R 45 Parque Berrío
└─R 70 Poblado
   ├─L 60 Exposiciones
   │  ├─L 52 Cisneros
   │  │  └─R 56 Estadio
   │  │     ├─L 54 Suramericana
   │  │     └─R 58 Floresta
   │  │        └─R 59 San Javier
   │  └─R 65 Industriales
   └─R 80 Itagüí
      └─R 90 La Estrella
```

Las búsquedas del criterio: San Antonio (50) está en la raíz y requiere 1 comparación; San Javier (59), a profundidad 7, requiere 7; Niquía (10), 4; código inexistente 33 requiere 4 comparaciones (50, 30, 40, 35). Los códigos únicos permiten BST sin ramas de igualdad. `pruebas/arbolBusqueda.js` comprueba inserción, estructura, profundidad y política de duplicados.

## MiniReto 3 — Recorridos del índice

Predicción registrada antes de ejecutar, para el BST del dibujo:

- **Inorden** (tableros ordenados): `10, 20, 25, 27, 29, 30, 35, 40, 45, 50, 52, 54, 56, 58, 59, 60, 65, 70, 80, 90`.
- **Preorden** (exportar/reconstruir): `50, 30, 20, 10, 25, 27, 29, 40, 35, 45, 70, 60, 52, 56, 54, 58, 59, 65, 80, 90`.
- **Postorden** (procesar/liberar hijos antes que padres): `10, 29, 27, 25, 20, 35, 45, 40, 30, 54, 59, 58, 56, 52, 65, 60, 90, 80, 70, 50`.

Los tres recorridos son recursivos y aceptan callback. Insertar de nuevo el preorden reconstruye la misma firma estructural del BST original. El postorden visita los 20 nodos y el índice tiene ocho hojas. La altura real es de 7 niveles; para 20 nodos la mínima teórica es `ceil(log2(21)) = 5` niveles. Cada recorrido cuesta O(n).

## MiniReto 4 — Índice consultable v0.1

`minimo` y `maximo` siguen los enlaces extremos del BST. `rango(desde,hasta)` hace recorrido en orden y poda el subárbol izquierdo si el código actual ya es menor/igual al límite inferior, y el derecho si ya supera el límite superior. La zona norte `rango(10,30)` devuelve códigos `10,20,25,27,29,30` en orden.

El mínimo es Niquía (10) y el máximo La Estrella (90). Al insertar los mismos 20 registros por código ascendente, cada nodo se agrega como hijo derecho: altura 20 niveles; buscar San Javier (59) requiere 15 comparaciones y La Estrella (90), 20. El árbol se comporta como una lista enlazada, por lo que buscar e insertar pasan de O(log n) promedio en un árbol razonablemente equilibrado a O(n); cargarlo cuesta O(n²). Un BST simple no garantiza balance por sí solo. `node src/indice.js` muestra el reporte y `pruebas/consultasIndice.js` comprueba resultados y casos borde.

## MiniReto 5 — Grafo de la red

`Grafo` usa `Map<codigo, Set<vecino>>`, crea cada conexión en ambos sentidos, evita vecinos duplicados y conserva la línea de cada arista. `red.js` construye cada tramo entre estaciones consecutivas de A, B, K y T. Resultado: 20 estaciones únicas, 21 conexiones no dirigidas y 42 referencias de vecinos; transbordos por grado > 2: Caribe (30), Hospital (40), San Antonio (50), Estadio (56) e Industriales (65).

La adyacencia sigue estas cadenas, incluidas las conexiones del tranvía:

```text
A: 10—20—30—35—40—45—50—60—65—70—80—90
B: 50—52—54—56—58—59
K: 30—25—27—29
T: 40—56—65
```

Una matriz de 20×20 usaría 400 celdas y ofrecería consulta de arista O(1); la lista almacena 42 referencias (más los 20 mapas) y explorar vecinos cuesta proporcional al grado, lo que conviene para una red pequeña y dispersa. `pruebas/grafo.js` verifica simetría, conteo, transbordos y deduplicación.

## MiniReto 6 — DFS, cierres y estaciones críticas

El DFS recursivo marca cada código antes de explorar vecinos. El iterativo usa una pila explícita y los mismos códigos visitados; ambos alcanzan las 20 estaciones en la red abierta. Con Estadio (56) cerrada aparecen dos componentes: la principal de 17 estaciones y `[58,59]` (Floresta y San Javier), que queda aislada.

Traza DFS recursiva desde Santo Domingo (29), primeros seis llamados: `29 → 27 → 25 → 30 → 20 → 10`; las llamadas quedan pendientes mientras se explora cada rama y vuelven al nodo anterior al terminarla.

Al cerrar individualmente una estación, el análisis encontró articulaciones: Bello (20), Acevedo (25), Andalucía (27), Caribe (30), Universidad (35), Hospital (40), Estadio (56), Floresta (58), Industriales (65), Poblado (70) e Itagüí (80). Ejemplos: cerrar Caribe produce tres componentes (ramal Niquía/Bello, ramal K y resto); cerrar Floresta separa San Javier; cerrar Itagüí separa La Estrella. `dfs` y `componentes` cuestan O(V+E); probar el cierre de cada estación reutilizando componentes cuesta O(V(V+E)), aceptable para las 20 estaciones de este piloto.

## MiniReto 7 — BFS y camino con menos paradas

`rutaMasCorta(origen,destino,cerradas)` usa una cola con índice de frente, `Set` de visitados y `Map` de padres. Marca cada estación al encolarla y reconstruye desde el destino hacia el origen. En el grafo sin pesos obtiene el menor número de conexiones: O(V+E) tiempo y O(V) memoria.

Traza BFS desde Niquía (capas hasta descubrir San Javier):

```text
Nivel 0: [10]
Nivel 1: [20]
Nivel 2: [30]
Nivel 3: [35, 25]
Nivel 4: [40, 27]
Nivel 5: [45, 56, 29]
Nivel 6: [50, 54, 58, 65]
Nivel 7: [60, 52, 59, 70]  ← se descubre 59
```

Niquía→San Javier por BFS: `10-20-30-35-40-56-58-59` (7 paradas, usando tranvía). El DFS siguiendo primero vecinos en orden encontró `10-20-30-35-40-45-50-60-65-56-58-59` (11 paradas); DFS encuentra un camino, no garantiza que sea mínimo.

Santo Domingo→Poblado: `29-27-25-30-35-40-56-65-70` (8). Cerrando Estadio (56): `29-27-25-30-35-40-45-50-60-65-70` (10). Niquía→San Javier con 56 cerrada resulta inalcanzable. La ruta de La Estrella a Floresta tiene cinco paradas (`90-80-70-65-56-58`). También se manejan origen igual a destino (cero paradas), código inexistente y estaciones cerradas.

## MiniReto 8 — Planificador integrado v0.2

`node src/planificador.js 10 59` valida los dos códigos con `ArbolBusqueda`, consulta el grafo y presenta estaciones, líneas por tramo, número de paradas y transbordos. La ruta es Niquía—Bello—Caribe—Universidad—Hospital—Estadio—Floresta—San Javier: 7 paradas y cambios A→T en Hospital y T→B en Estadio. `--cerradas 56` vuelve a calcular: Santo Domingo→Poblado toma 10 paradas por A; Niquía→San Javier se informa inalcanzable. También se verifican código inexistente, cierre inválido y origen=destino.

| Estructura | Uso | Complejidad principal |
| --- | --- | --- |
| Árbol general | Describe jerarquía red/líneas/estaciones/servicios | Recorrer O(n) |
| BST | Validar códigos y traducirlos a estaciones | O(h), promedio O(log n), degenerado O(n) |
| Grafo con lista | Modelar conexiones reales y alternativas | Explorar O(V+E) |
| Cola | Mantener estaciones de BFS por descubrir | Encolar/desencolar O(1) amortizado |
| Pila | Implementación iterativa de DFS | Apilar/desapilar O(1) amortizado |
| Set | Evitar revisitas y aplicar cierres | Existencia O(1) promedio |
| Map | Reconstruir ruta desde padres | Consulta O(1) promedio |

## MiniReto 9 — Simulacro: validaciones duplicadas

**Protocolo hablado para el reto:** (1) repetir: detectar cobros repetidos para misma tarjeta/estación/minuto; (2) preguntar tamaño máximo y si el valor repetido se devuelve por evento; (3) cubrir vacío, únicos, repetido exacto y misma tarjeta en minutos distintos; (4) fuerza bruta compara cada pareja, O(n²); (5) optimizar con `Set` sobre clave compuesta, O(n) esperado; (6) recorrer una vez y registrar una aparición posterior como duplicada; (7) con la muestra salen los registros 3 y 7; (8) tiempo O(n), memoria O(n).

`validacionesDuplicadas` usa `JSON.stringify([tarjeta,estacion,hora])` para evitar colisiones entre campos y devuelve cada ocurrencia cobrada de más. `montoACorregir` suma los valores de esas ocurrencias. La muestra detecta dos registros: T-101/50/07:02 y T-330/56/07:05; corrige $6.000. T-205 en 30 a 07:02 y 07:09 no se considera duplicado.

**Autoevaluación del artefacto:** comprensión 5/5 (la clave incluye los tres campos), diseño 5/5 (Set), corrección 5/5 (muestra y casos triples), complejidad 5/5 (O(n) esperado), comunicación 4/5 (la explicación está escrita y falta practicarla en voz alta). **Evaluación de compañero:** pendiente para el simulacro presencial; no se inventa una calificación. Fortaleza a observar: explicar por qué la hora forma parte de la clave. Oportunidad: preguntar las restricciones antes de codificar.

## MiniReto 10 — Demanda y estaciones más usadas

`horaPico(porMinuto,k)` suma la primera ventana y actualiza en O(1) por movimiento, recorriendo el arreglo una sola vez. Para k=5 devuelve inicio 6:14 y 1.630 validaciones. Empates conservan la primera ventana. Tiempo O(n), memoria O(1).

`crearValidaciones()` produce de forma repetible 50.000 validaciones de las 20 estaciones. `estacionesMasUsadas` cuenta con Map y ordena las s estaciones distintas: O(n+s log s) tiempo y O(s) memoria. Esta ejecución dio Niquía 2.563, Suramericana 2.562 y Santo Domingo 2.556. Si solo se necesitan las tres primeras, selección parcial reduce el ordenamiento a O(s·3), conservando el conteo O(n); con solo 20 estaciones ambas opciones son pequeñas.

**Autoevaluación técnica:** la ventana identifica correctamente «consecutivos»; el Map responde al conteo por estación; los casos k inválido y k mayor que n tienen salida definida. **Evaluación de compañero/pistas:** pendiente del simulacro presencial; no se presenta como ya realizada. En la entrevista real, registrar si se necesitó alguna pista y una oportunidad de mejora al terminar la ronda.

## MiniReto 11 — Mantenimiento sin ciclos

Las aristas van del requisito a la tarea que lo necesita. El plan original:

```text
T1 → T2 → T4 → T5
          ↑   │
          T3 ←┘
          T4 → T6
```

El ciclo detectado es `T3 → T4 → T5 → T3`: actualizar señalización requiere sensores; probar requiere actualizar; instalar sensores requería haber probado. DFS usa estados 0 (sin visitar), 1 (en proceso) y 2 (terminada); al encontrar una arista hacia una tarea en proceso reconstruye el ciclo desde la pila.

Corrección propuesta: los sensores se pueden instalar después del cambio de rieles, así que se cambia `T5 requiere T4` por `T5 requiere T2`. El grafo corregido ya no tiene ciclos y un orden válido es `T1, T2, T5, T3, T4, T6`. Cada tarea aparece después de todos sus requisitos. Detección y orden topológico cuestan O(V+E) tiempo y O(V) memoria.

`node src/planificador.js --mantenimiento` imprime diagnóstico, corrección y orden válido.

## MiniReto 12 — Integración y lanzamiento v1.0

El repositorio queda organizado en `src/estructuras/`, `src/dominio/` y `src/retos/`. El BFS usa una cola FIFO propia; el planificador integra validación con BST, ruta con nombres/líneas/transbordos/cierres, listado inorden, rangos, estaciones críticas y diagnóstico del mantenimiento. `pruebas/todo.js` recorre casos normales y borde de esas cinco consultas, las estructuras, los dos retos de entrevista y el balanceo con pila; cada caso informa `OK` o `FALLA`.

La tabla de decisiones técnicas y los comandos están en README. El guion de cinco minutos está en `sustentacion.md`, con dos demostraciones, una decisión argumentada y una mejora futura. La presentación ante el grupo y la evaluación de compañeros se completan en vivo; la bitácora no atribuye evaluaciones que aún no se han recibido.

### Resumen de los 12 MiniRetos

1. Árbol general de la red y servicios, recursión, hojas y altura.
2. BST con las 20 estaciones, inserción en el orden dado, búsquedas contadas y duplicados ignorados.
3. Inorden, preorden, postorden, reconstrucción idéntica, altura y hojas.
4. Mínimo, máximo, rango podado y medición del BST degenerado.
5. Grafo no dirigido de las líneas A/B/K/T, transbordos y elección de lista de adyacencia.
6. DFS recursivo/iterativo, componentes, cierre de Estadio y articulaciones.
7. BFS, reconstrucción del camino mínimo, cierres y casos borde.
8. Planificador v0.2 integrado con códigos, nombres, líneas y transbordos.
9. Detección de cobros duplicados con Set y cálculo de $6.000 a corregir.
10. Ventana pico de cinco minutos y top tres de estaciones mediante Map.
11. Ciclo de mantenimiento detectado por DFS, corregido y ordenado topológicamente.
12. Integración v1.0, pruebas `OK/FALLA`, documentación y guion de sustentación.

**Reflexión:** la señal más útil fue traducir palabras del problema a estructuras antes de programar: «ruta más corta» llevó a BFS; «repetido» a Set; «consecutivos» a ventana deslizante; «dependencias» a grafo dirigido y detección de ciclos. La explicación de complejidad ayudó a comparar soluciones y a reconocer cuándo el BST pierde su ventaja.
