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
