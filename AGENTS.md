# Convenciones de agentes y naming — Proyecto `e-commerce`

Este archivo define convenciones sencillas y prácticas para el proyecto `e-commerce` (TypeScript + Node + Docker Compose). Está pensado para quien está aprendiendo: sin cosas "fancy", sólo reglas claras y ejemplos.

## Principios generales
- Mantener nombres explícitos y consistentes entre capas.
- Separar responsabilidades: `domain`, `application`, `infrastructure`, `composition`, `shared`.
- Evitar barrels que exporten cruzado; limitar `index.ts` a subcarpetas del mismo nivel.

## Convenciones de naming

- **Entidades y Value Objects:** PascalCase
	- Ejemplos: `Order`, `Price`, `SKU`, `Quantity`, `Customer`.

- **Puertos (interfaces / ports):** Nombre del dominio + sufijo técnico (PascalCase)
	- Repositorios: `OrderRepository`, `ProductRepository`.
	- Servicios externos / domain services: `PricingService`, `PaymentGateway`.

- **Adaptadores (implementaciones):** Nombre del puerto + sufijo técnico (PascalCase)
	- In-memory / testing: `InMemoryOrderRepository`.
	- Persistencia SQL: `PostgresOrderRepository`.
	- API adapters: `StripePaymentGateway`.

- **Casos de uso (use-cases / interactors):** PascalCase con verbo
	- Ejemplos: `CreateOrder`, `AddItemToOrder`, `CancelOrder`, `CalculateShipping`.

- **Controladores HTTP:** Recurso + `Controller` y métodos describen la acción
	- Ejemplo: `OrdersController.create`, `OrdersController.getById`.

- **Nombres de ficheros:** kebab-case para archivos, TypeScript archivos con sufijo semántico
	- Ejemplo: `create-order.usecase.ts`, `orders.controller.ts`, `order.entity.ts`.

## Estructura recomendada (mapeo simple)

- `src/domain/` — Entidades, ValueObjects, errores y eventos de dominio
	- `src/domain/entities/order.entity.ts` -> `Order`

- `src/application/` — Casos de uso, DTOs, puertos (interfaces)
	- `src/application/use-cases/CreateOrder.ts` -> `CreateOrder` (clase o función)
	- `src/application/ports/OrderRepository.ts` -> interfaz `OrderRepository`

- `src/infrastructure/adapters/` — Implementaciones concretas
	- `src/infrastructure/adapters/postgres/PostgresOrderRepository.ts`
	- `src/infrastructure/adapters/in-memory/InMemoryOrderRepository.ts`

- `src/infrastructure/http/controllers/` — Controladores HTTP
	- `src/infrastructure/http/controllers/orders.controller.ts` -> `OrdersController`

- `src/composition/container.ts` — Inyección y wiring (bindings entre puertos y adaptadores)

## Ejemplos rápidos (naming práctico)

- Puerto (interfaz):
	- `export interface OrderRepository { save(order: Order): Promise<void>; findById(id: string): Promise<Order | null>; }`

- Adaptador Postgres:
	- `class PostgresOrderRepository implements OrderRepository { /* ... */ }`

- Caso de uso:
	- `export class CreateOrder { constructor(private readonly orderRepo: OrderRepository) {} async execute(dto: CreateOrderDto) { /* ... */ } }`

- Controlador HTTP:
	- `class OrdersController { async create(req, res) { await this.createOrderUseCase.execute(req.body); res.status(201).send(); } }`

## Docker Compose y servicios

- Mantener servicios con nombres claros y consistentes en `docker-compose.yml`:
	- `db` → Postgres (service name: `postgres` o `db`)
	- `app` → servicio Node (service name: `app`)
	- `redis` → cache si aplica

- Sugerencia mínima de `docker-compose`:
	- `version: '3.8'`
	- servicios: `app`, `db`, `redis` (si aplica)

## Reglas prácticas y recomendaciones

- Usa TypeScript estricto (`strict: true`) para detectar problemas de tipos temprano.
- Tests: coloca pruebas en `tests/` y nómbralas `*.spec.ts` (usando `vitest` / `jest`).
- Logs: mensajes en español para la coordinación del equipo si así lo prefieren, pero los símbolos de código manténlos en inglés y consistentes.
- Evita exportaciones globales desde `src/index.ts` que mezclen capas; si necesitas un barrel, hazlo por carpeta (`src/domain/index.ts`).

## Ejemplo de naming aplicado al proyecto `e-commerce`

- Entidades: `Product`, `Order`, `Customer`, `Cart`.
- VOs: `Money`, `SKU`, `Quantity`.
- Puertos: `ProductRepository`, `OrderRepository`, `PaymentGateway`, `ShippingService`.
- Adaptadores: `PostgresProductRepository`, `InMemoryOrderRepository`, `StripePaymentGateway`.
- Casos de uso: `CreateOrder`, `AddItemToCart`, `CheckoutCart`.
- Controllers: `ProductsController.list`, `OrdersController.create`.
 
## Antipatrones (warnings)

- Colocar DTOs en `infrastructure` (antipatrón): los DTOs de entrada y salida deben vivir en la capa `application` o en un módulo `dtos/` compartido por casos de uso y controladores. Mantenerlos en `application` evita que la infraestructura dicte la forma de la lógica de negocio.

- Importar `express`/`fastify`/`prisma` desde `application` o `domain` (antipatrón): esas librerías son detalles de infraestructura. Importálas solo en `infrastructure` (ej.: `infrastructure/http/` o `infrastructure/persistence/`) y adapta su uso mediante puertos/interfaces.

- Hacer singleton global del repositorio en `domain` (antipatrón): evitar estados globales en `domain`. Inyectá la dependencia desde `composition/container.ts` y controla el ciclo de vida en infraestructura/composición para facilitar tests y paralelismo.

- Usar `index.ts` que re-exporta capas cruzadas (antipatrón): los barrels que mezclan `domain` y `infrastructure` introducen dependencias circulares y acoplan módulos. Si necesitás re-exports, limitalos a la misma capa (ej. `src/domain/index.ts`).

- Leer `process.env` fuera de `infrastructure/config` (antipatrón): centralizá la lectura de variables de entorno en `infrastructure/config` y pasá la configuración a capas superiores mediante objetos de config o inyección de dependencias.

