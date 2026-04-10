# Genderize API

A REST API built with NestJS that provides gender classification for given names by integrating with the external Genderize.io API. It processes user-provided names, fetches predictions from Genderize.io, applies custom business logic (e.g., confidence scoring), and returns structured JSON responses.

## Features

- **Name Classification**: Accepts a name and returns gender prediction with probability, sample size, and confidence flag.
- **Confidence Scoring**: Computes confidence based on probability ≥ 0.7 and sample size ≥ 100.
- **Input Validation**: Rejects invalid inputs like empty names or arrays.
- **Error Handling**: Provides consistent error responses with appropriate HTTP status codes.
- **CORS Support**: Enabled for browser-based requests.

## API Documentation

### Endpoint

`GET /api/classify?name={string}`

### Query Parameters

- `name` (required): The name to classify (string, non-empty after trimming).

### Success Response (200)

```json
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.98,
    "sample_size": 245,
    "is_confident": true,
    "processed_at": "2026-04-10T11:08:51.000Z"
  }
}
```

### Error Responses

- **400 Bad Request**: Missing or empty name.
- **422 Unprocessable Entity**: Invalid name format or no prediction available.
- **502 Bad Gateway**: Upstream API failure.

```json
{
  "status": "error",
  "message": "Name is required"
}
```

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd genderize-api
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:5500`.

## Usage

### Development

- **Start Dev Server**: `npm run start:dev` (with hot reload).
- **Build**: `npm run build` (outputs to `dist/`).
- **Production Start**: `npm run start:prod`.

### Environment Variables

Create a `.env` file in the root directory:

```
PORT=5500
```

## Testing

Run unit and E2E tests:

```bash
npm run test
```

Run E2E tests only:

```bash
npm run test:e2e
```

## Technology Stack

- **Framework**: NestJS (v11)
- **Language**: TypeScript (v5.7.3)
- **Runtime**: Node.js 18+
- **Testing**: Jest, Supertest
- **Linting**: ESLint, Prettier
