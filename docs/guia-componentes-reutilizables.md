# Guia de arquitectura y componentes reutilizables - Pilsa

## Idea principal

Pilsa esta organizada para escalar como una SaaS: no todo lo reutilizable vive en una sola carpeta `shared`. La aplicacion separa los componentes por responsabilidad y por dominio del producto.

La regla principal es:

> Lo generico va en `components`. Lo que pertenece a una funcionalidad del negocio va en `features`.

Esto evita que una carpeta compartida crezca sin control cuando el producto tenga mas modulos, mas pantallas y mas equipos trabajando.

## Estructura aplicada

```txt
src/
|-- app/
|-- components/
|   |-- ui/
|   |-- layout/
|   |-- data-display/
|   `-- feedback/
|-- features/
|   |-- announcements/
|   |   |-- api/
|   |   |-- components/
|   |   `-- mock/
|   |-- auth/
|   |   |-- api/
|   |   `-- mock/
|   |-- courses/
|   |   |-- api/
|   |   |-- components/
|   |   |-- hooks/
|   |   `-- mock/
|   |-- lessons/
|   |   |-- api/
|   |   |-- components/
|   |   |-- hooks/
|   |   `-- mock/
|   `-- reviews/
|       `-- mock/
|-- lib/
|   |-- api/
|   |   `-- client.ts
|   |-- types/
|   `-- utils.ts
`-- store/
```

## `components/ui`

Aqui van piezas base de interfaz. Son componentes genericos, sin reglas del negocio.

Ejemplos:

```txt
src/components/ui/button.tsx
src/components/ui/input.tsx
src/components/ui/tabs.tsx
src/components/ui/select.tsx
src/components/ui/dialog.tsx
src/components/ui/AppCard.tsx
src/components/ui/PillButton.tsx
```

### `AppCard`

Ruta:

```txt
src/components/ui/AppCard.tsx
```

Sirve para estandarizar tarjetas: fondo blanco, borde, sombra, padding y bordes redondeados.

Ejemplo:

```tsx
<AppCard padding="lg">
  <h2>Mis Datos</h2>
</AppCard>
```

Frase para sustentar:

> `AppCard` centraliza la apariencia de las tarjetas. Si cambia la sombra, el borde o el padding, se modifica un solo componente y el cambio se propaga.

### `PillButton`

Ruta:

```txt
src/components/ui/PillButton.tsx
```

Sirve para botones principales tipo pildora.

Ejemplo:

```tsx
<PillButton>Ver Contenido</PillButton>
```

Frase para sustentar:

> `PillButton` evita repetir clases de Tailwind para botones principales. Si cambia el color o la forma del boton, se ajusta en un solo archivo.

## `components/data-display`

Aqui van componentes que muestran informacion.

Ejemplos:

```txt
src/components/data-display/AppProgress.tsx
src/components/data-display/DataRow.tsx
src/components/data-display/RatingStars.tsx
```

`AppProgress` muestra barras de progreso, como avance del curso o perfil completado.

`DataRow` muestra datos de solo lectura en formato etiqueta/valor.

`RatingStars` muestra estrellas de calificacion.

Frase para sustentar:

> `data-display` agrupa componentes que presentan informacion. No son formularios ni navegacion; su responsabilidad es mostrar datos de forma consistente.

## `components/feedback`

Aqui van componentes que comunican estados al usuario.

Ejemplo:

```txt
src/components/feedback/EmptyState.tsx
```

`EmptyState` sirve cuando una seccion no tiene datos.

Frase para sustentar:

> `EmptyState` mantiene consistentes los mensajes cuando una lista esta vacia, sin repetir estructura visual en cada pantalla.

## `components/layout`

Aqui van componentes que forman la estructura general de la aplicacion.

Ejemplos:

```txt
src/components/layout/Sidebar.tsx
src/components/layout/Topbar.tsx
src/components/layout/DashboardPageShell.tsx
src/components/layout/DashboardBreadcrumb.tsx
src/components/layout/SidebarMenuItem.tsx
```

Frase para sustentar:

> `layout` contiene la estructura comun del dashboard, como menu lateral, barra superior, breadcrumb y contenedor de pagina.

## `features`

Aqui van piezas que pertenecen a modulos reales del producto. Cada feature puede tener:

```txt
api/
components/
hooks/
mock/
```

Esto permite que cada modulo crezca de forma independiente.

### `features/courses`

Contiene lo relacionado con cursos.

```txt
src/features/courses/api/cursos.ts
src/features/courses/hooks/useCursos.ts
src/features/courses/components/CursoCard.tsx
src/features/courses/mock/cursos.mock.ts
```

Frase para sustentar:

> Todo lo que pertenece al dominio de cursos vive cerca: su API, sus hooks, sus mocks y sus componentes.

### `features/lessons`

Contiene lo relacionado con lecciones.

```txt
src/features/lessons/api/lecciones.ts
src/features/lessons/api/notas.ts
src/features/lessons/api/preguntas.ts
src/features/lessons/hooks/useLeccion.ts
src/features/lessons/hooks/useNotas.ts
src/features/lessons/hooks/usePreguntas.ts
src/features/lessons/components/LeccionTabs.tsx
src/features/lessons/components/NotesPanel.tsx
src/features/lessons/components/QAPanel.tsx
```

### `features/announcements`

Contiene anuncios.

```txt
src/features/announcements/api/anuncios.ts
src/features/announcements/components/AnuncioItem.tsx
src/features/announcements/mock/anuncios.mock.ts
```

### `features/auth`

Contiene autenticacion y usuarios mock.

```txt
src/features/auth/api/auth.ts
src/features/auth/mock/usuarios.mock.ts
```

### `features/reviews`

Contiene datos mock relacionados con resenas y calificaciones.

```txt
src/features/reviews/mock/resenas.mock.ts
src/features/reviews/mock/calificaciones.mock.ts
```

## `lib`

`lib` queda para elementos realmente transversales.

```txt
src/lib/api/client.ts
src/lib/types/index.ts
src/lib/utils.ts
```

`client.ts` es el cliente base para llamadas HTTP.

`types/index.ts` contiene contratos TypeScript compartidos.

`utils.ts` contiene utilidades globales como `cn`.

## Como explicar la decision de arquitectura

Puedes decir:

> Antes, todos los componentes reutilizables podian terminar en una carpeta comun. Eso funciona en proyectos pequenos, pero en una SaaS grande se vuelve dificil de navegar. Por eso separamos por responsabilidad y por dominio: los componentes base van en `components/ui`, los componentes de visualizacion en `components/data-display`, los estados en `components/feedback`, la estructura en `components/layout` y los modulos de negocio en `features`.

## Frase clave

> No todo componente reutilizable debe ser global. Un componente puede ser reutilizable dentro del modulo de cursos, lecciones o perfil, y por eso debe vivir cerca de su dominio.

## Beneficios

- Menos caos en carpetas compartidas.
- Mejor separacion de responsabilidades.
- Mas facil encontrar donde vive cada componente.
- Mas facil escalar el producto con nuevos modulos.
- Mas facil trabajar en equipo.
- Menos riesgo de romper partes no relacionadas.
- Mejor preparacion para conectar backend, hooks y tipos por feature.
