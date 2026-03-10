# Pokemon Team Builder – Angular Challenge

Este repositorio contiene mi solución para el challenge técnico de Front-End utilizando Angular.  
La aplicación permite buscar Pokémon utilizando la API pública, visualizar sus detalles y construir un equipo de hasta seis Pokémon.

---

# Instalación y ejecución

Instalar dependencias:

npm install

Ejecutar la aplicación:

npm start

Correr los tests:

npm test

La aplicación se ejecuta en:

http://localhost:4200

---

# Decisiones técnicas

## Optimización de búsqueda con RxJS

La funcionalidad de búsqueda fue implementada utilizando operadores de RxJS:

- debounceTime para evitar llamadas innecesarias a la API mientras el usuario escribe.
- distinctUntilChanged para evitar repetir búsquedas idénticas.
- switchMap para cancelar requests en vuelo cuando cambia el query.

Este patrón es común en sistemas de búsqueda reactivos porque evita race conditions y reduce la carga sobre la API.

---

## Integridad del estado en TeamStore

El método add() dentro de TeamStore incluye validaciones para mantener la integridad del estado.

Decisiones implementadas:

- Los nombres de Pokémon se normalizan usando trim() y toLowerCase() para evitar duplicados case-insensitive.
- El tamaño del equipo está limitado a un máximo de 6 Pokémon, siguiendo la regla clásica de los juegos.
- El estado del equipo se persiste utilizando localStorage, lo que permite que el equipo sobreviva a recargas de la página o nuevas instancias del store.

---

## Estado compartido entre componentes

Inicialmente TeamStore era instanciado directamente en múltiples componentes utilizando new TeamStore().  
Esto generaba múltiples instancias del store y estados inconsistentes.

Para resolverlo:

- TeamStore fue refactorizado como un servicio Angular.
- Se utilizó el decorador:

@Injectable({ providedIn: 'root' })

Esto garantiza una única instancia singleton compartida en toda la aplicación.

De esta forma, DetailComponent y TeamBuilderComponent consumen la misma instancia a través del sistema de Dependency Injection de Angular, permitiendo que cualquier cambio en el equipo se refleje inmediatamente en ambos componentes.

---

## Paginación y control de tamaño de lista

La lista de Pokémon ahora soporta:

- Selección de tamaño de página (20, 50 o 100 elementos)
- Navegación con botones Next y Back
- Cálculo dinámico de offset

La paginación utiliza la fórmula estándar:

offset = (page - 1) * pageSize

El servicio PokemonService envía los parámetros limit y offset directamente a la PokeAPI.

Para no comprometer los tests provistos, la lógica de createSearchStream se mantuvo aislada, mientras que la paginación se resolvió en el SearchComponent.

---

# Mejoras de UI / UX

Se implementaron varias mejoras para mejorar la experiencia de usuario:

- Modal animado de captura que reemplaza el alert al agregar un Pokémon al equipo.
- Validación del botón de agregado:
  - Se deshabilita si el Pokémon ya está en el equipo.
  - Se deshabilita si el equipo ya alcanzó el máximo de 6.
- Visualización de sprites de Pokémon dentro del Team Builder.
- Interfaz inspirada en una Pokédex retro.
- Botón de navegación para volver desde la vista de detalle.
- Controles de paginación visuales.

---

# Posibles mejoras futuras

Si hubiera más tiempo disponible, se podrían implementar las siguientes mejoras:


## Estrategia de búsqueda más completa

Actualmente la búsqueda filtra los resultados obtenidos de la página actual de la API.  
Una mejora posible sería implementar una búsqueda global que no dependa únicamente de la página cargada.

## Expansión de tests

Agregar tests adicionales para:

- Edge cases de TeamStore

