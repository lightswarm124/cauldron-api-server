# Oracle API Documentation

This document provides an overview of the Oracle API routes implemented in the Nest.js application. The Oracle API is designed to fetch price history and closest price data for Bitcoin Cash tokens from the external `indexer.cauldron.quest` service, specifically for the Delphi oracle.

## Overview

The Oracle module exposes endpoints to retrieve historical price data and the closest price for a given token at a specific timestamp. The module integrates with the external API at `https://indexer.cauldron.quest/oracle` to fetch this data. It is built using Nest.js and includes a controller, service, and type definitions to ensure type-safe interactions.

### Module Structure

- **Module**: `OracleModule` (`src/oracle/oracle.module.ts`)
  - Registers the `OracleService` and `OracleController`, and imports `HttpModule` for external HTTP requests.
- **Service**: `OracleService` (`src/oracle/oracle.service.ts`)
  - Handles HTTP requests to the external Oracle API.
- **Controller**: `OracleController` (`src/oracle/oracle.controller.ts`)
  - Defines RESTful endpoints for accessing Oracle data.
- **Types**: `OraclePrice`, `OracleHistoryResponse`, `OracleClosestResponse` (`src/oracle/types.ts`)
  - Defines the structure of the Oracle API responses.

## Endpoints

The Oracle API is accessible under the `/oracle` route prefix. The following endpoints are available:

### 1. GET /oracle/delphi/:token/history

- **Description**: Retrieves the historical price data for a specific token, optionally filtered by a time range and aggregated by a step size.
- **Parameters**:
  - `token` (path, required): The token ID (e.g., a 64-character hexadecimal string).
  - `start` (query, optional): Unix timestamp for the start of the period (defaults to server-defined, typically 30 days ago).
  - `end` (query, optional): Unix timestamp for the end of the period (defaults to server-defined, typically now).
  - `stepsize` (query, optional): Seconds per interval for aggregating price data (defaults to server-defined, typically 3600 seconds).
- **Response**: An array of `OraclePrice` objects, each containing:
  - `timestamp`: Unix timestamp of the price data point.
  - `price`: The price in satoshis per token.
- **Example**:
  ```bash
  curl "http://localhost:3000/oracle/delphi/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890/history?start=1727963300&end=1727964500&stepsize=3600"
  ```
  **Response Example**:
  ```json
  [
    { "timestamp": 1727963300, "price": 40.0 },
    { "timestamp": 1727963900, "price": 60.0 }
  ]
  ```

### 2. GET /oracle/delphi/closest

- **Description**: Retrieves the price data closest to a specified timestamp for a given token.
- **Parameters**:
  - `token_id` (query, required): The token ID (e.g., a 64-character hexadecimal string).
  - `timestamp` (query, required): Unix timestamp to find the closest price for.
- **Response**: An `OraclePrice` object containing:
  - `timestamp`: Unix timestamp of the closest price data point.
  - `price`: The price in satoshis per token.
- **Example**:
  ```bash
  curl "http://localhost:3000/oracle/delphi/closest?token_id=abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890&timestamp=1727963400"
  ```
  **Response Example**:
  ```json
  { "timestamp": 1727963400, "price": 40.0 }
  ```

## Setup Instructions

### Prerequisites

- **Node.js**: Version 16 or higher.
- **Nest.js CLI**: Install globally with `npm install -g @nestjs/cli`.
- **Dependencies**: Ensure all dependencies in `package.json` are installed (`npm install`).

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-directory>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm run start:dev
   ```
   The API will be available at `http://localhost:3000` (or your configured port).

### Project Structure

- `src/oracle/oracle.module.ts`: Defines the Nest.js module for Oracle routes.
- `src/oracle/oracle.service.ts`: Contains the logic for fetching Oracle data from the external API.
- `src/oracle/oracle.controller.ts`: Defines the RESTful endpoints.
- `src/oracle/types.ts`: TypeScript interfaces for Oracle data.

### Dependencies

- `@nestjs/core`, `@nestjs/common`: Core Nest.js framework.
- `@nestjs/axios`: For HTTP requests to the external Oracle API.
- `rxjs`: For handling asynchronous HTTP responses.

## Usage Notes

- **Base URL**: The service connects to `https://indexer.cauldron.quest/oracle` for data. Ensure this external API is accessible.
- **Error Handling**: The API throws standard HTTP errors (e.g., 500 for server errors) if the external API request fails.
- **Validation**: The `token` and `token_id` parameters should be valid 64-character hexadecimal token IDs. The `timestamp` parameter should be a valid Unix timestamp. Invalid inputs may result in errors from the external API.
- **Optional Parameters**: For `/oracle/delphi/:token/history`, omitting `start`, `end`, or `stepsize` uses server-side defaults, ensuring flexibility in querying historical data.

## Testing

Unit tests for the Oracle module are not yet implemented. To add tests:

1. Create a `src/oracle/oracle.service.spec.ts` file.
2. Mock the `HttpService` using Jest to simulate responses from `https://indexer.cauldron.quest/oracle`.
3. Test the `getOracleHistory` and `getClosestOraclePrice` methods for correct URL construction, parameter handling, and response processing.

Example test setup:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { OracleService } from './oracle.service';
import { of } from 'rxjs';

describe('OracleService', () => {
  let service: OracleService;
  let mockHttpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    mockHttpService = { get: jest.fn() } as any;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OracleService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();
    service = module.get<OracleService>(OracleService);
  });

  it('should fetch oracle history', async () => {
    const mockData = [{ timestamp: 1727963300, price: 40.0 }];
    mockHttpService.get.mockReturnValue(of({ data: mockData }));
    const result = await service.getOracleHistory(
      'testToken',
      1727963300,
      1727964500,
      3600,
    );
    expect(mockHttpService.get).toHaveBeenCalledWith(
      'https://indexer.cauldron.quest/oracle/delphi/testToken/history',
      { params: { start: 1727963300, end: 1727964500, stepsize: 3600 } },
    );
    expect(result).toEqual(mockData);
  });

  it('should fetch closest oracle price', async () => {
    const mockData = { timestamp: 1727963400, price: 40.0 };
    mockHttpService.get.mockReturnValue(of({ data: mockData }));
    const result = await service.getClosestOraclePrice('testToken', 1727963400);
    expect(mockHttpService.get).toHaveBeenCalledWith(
      'https://indexer.cauldron.quest/oracle/delphi/closest',
      { params: { token_id: 'testToken', timestamp: 1727963400 } },
    );
    expect(result).toEqual(mockData);
  });
});
```

## Contributing

- **Adding Endpoints**: Extend `OracleController` and `OracleService` for new Oracle-related routes.
- **Improving Types**: Refine `OraclePrice`, `OracleHistoryResponse`, or `OracleClosestResponse` if the external API provides more specific data structures.
- **Error Handling**: Add custom exception filters for specific error cases from the external API, such as invalid token IDs or timestamps.
