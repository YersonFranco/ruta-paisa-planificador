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
