# Product Catalog API Interview

## Objective
Build and debug a NestJS API for a Product Catalog using clean structure, DTO validation, and tests.

## Scenario
This interview repository contains:
- A Product Catalog domain backed by an in-memory store
- A bulk import flow that should create or update products
- A list products flow that is intentionally incomplete
- Tests that guide candidate investigation and implementation

## Product Model
Each product must include:
- `id: string`
- `name: string`
- `category: string`
- `price: number`
- `stockQuantity: number`
- `createdAt: Date`

## API Requirements
- `POST /products/bulk-import`
  - Accepts an array of products to create or update.
  - Processes each item asynchronously with a simulated delay.
- `GET /products`
  - Must return products from the in-memory store.
  - Must support:
    - pagination via `limit` and `offset`
    - optional filtering by `category`

## Candidate Tasks
1. Investigate the bulk import behavior and identify why the endpoint can return before item processing is finished.
2. Fix the bulk import processing so completion semantics are correct and deterministic.
3. Implement `GET /products` in the service:
   - Parse and validate query input via DTOs.
   - Apply `category` filter when provided.
   - Apply `offset` and `limit` pagination.
4. Make all relevant tests pass.
5. Keep the solution idiomatic to NestJS best practices.

## Technical Expectations
- Use NestJS modules/controllers/services organization.
- Use `class-validator` for request validation.
- Use `class-transformer` for numeric query transformation (`@Type(() => Number)`).
- Use global `ValidationPipe` with transform and whitelist settings.
- Keep business logic in the service layer.

## Test Guidance
- There is a test that currently passes for bulk import even with flawed behavior.
- There is a test for list products that should fail until the feature is implemented.
- Update tests as needed only after understanding intended behavior.

## Evaluation Criteria
- Correctness of async/concurrency handling
- Quality of pagination and filtering implementation
- Validation and type safety
- Code readability and maintainability
- Test quality and clarity

## Suggested Commands
```bash
npm install
npm run test
npm run start:dev
```

