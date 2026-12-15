# Ruta Paisa — Planificador de estaciones

Proyecto académico de Algoritmia 2. La Semana 4 construye un índice de estaciones con árboles, representa la red de Medellín como un grafo y encuentra rutas con BFS.

## Desarrollo

El código está implementado en JavaScript para Node.js, según la indicación del team leader. Cada MiniReto de la semana se registra en un commit individual.

## Índice v0.1

```bash
node src/indice.js
```

El índice BST permite buscar por código, listar estaciones ordenadas, consultar mínimo/máximo y obtener rangos con poda de ramas que no pueden contener resultados.

## Planificador v0.2

```bash
node src/planificador.js 10 59
node src/planificador.js 29 70 --cerradas 56
```

El comando valida los códigos en el BST, calcula la ruta con BFS y presenta nombres, paradas, líneas y transbordos. `--cerradas` acepta una lista de códigos separados por coma; si no existe una ruta, informa la razón.
