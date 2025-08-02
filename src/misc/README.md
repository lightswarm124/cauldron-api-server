# Miscellaneous (Misc) API Documentation

This document provides an overview of the Miscellaneous (Misc) API routes implemented in the Nest.js application. The Misc API is designed to handle various utility endpoints, such as fetching the latest transactions and unique user addresses, by integrating with the external `indexer.cauldron.quest` service.

## Overview

The Misc module exposes endpoints for retrieving recent transaction data and unique addresses associated with Bitcoin Cash tokens. These endpoints are grouped under the `/misc` route prefix to separate them from the core Cauldron, BCMR, and Oracle APIs. The module is built using Nest.js and includes a controller, service, and error handling to ensure robust and type-safe interactions with the external API.

### Module Structure

- **Module**: `MiscModule` (`src/misc/misc.module.ts`)
  - Registers the `MiscService` and `MiscController`, and imports `HttpModule` for external HTTP requests.
- **Service**: `MiscService` (`src/misc/misc.service.ts`)
  - Handles HTTP requests to the external API and includes validation logic for token IDs.
- **Controller**: `MiscController` (`src/misc/misc.controller.ts`)
  - Defines RESTful endpoints for accessing miscellaneous data.

## Endpoints

The Misc API is accessible under the `/misc` route prefix. The following endpoints are available:

### 1. GET /misc/tx/latest

- **Description**: Retrieves a list of the latest transactions, optionally filtered by a token ID, with pagination support.
- **Parameters**:
  - `limit` (query, optional): Number of transactions to return (default: 100, maximum: 10,000).
  - `offset` (query, optional): Number of transactions to skip for pagination (default: 0).
  - `token` (query, optional): Token ID to filter transactions (must be a 64-character hexadecimal string).
- **Response**: An array of transaction objects, each containing:
  - `txid`: Transaction ID (hex string).
  - `blockhash`: Block hash where the transaction was included, if any (hex string, nullable).
  - `timestamp_guess`: Estimated timestamp of the transaction (Unix timestamp).
- **Example**:
  ```bash
  curl "http://localhost:3000/misc/tx/latest?limit=50&offset=10&token=abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
  ```
  **Response Example**:
  ```json
  [
    {
      "txid": "1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
      "blockhash": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
      "timestamp_guess": 1727963400
    },
    {
      "txid": "fedcba0987654321fedcba0987654321fedcba0987654321fedcba0987654321",
      "blockhash": null,
      "timestamp_guess": 1727963500
    }
  ]
  ```
- **Error Responses**:
  - `400 Bad Request`: If the `token` parameter is not a valid 64-character hexadecimal string.
  - `500 Internal Server Error`: If the external API request fails.

### 2. GET /misc/user/unique_addresses

- **Description**: Retrieves data about unique addresses interacting with the system, typically aggregated by month.
- **Parameters**: None.
- **Response**: A JSON object or array containing unique address data (format depends on the external API, typically a list of monthly counts or addresses).
- **Example**:
  ```bash
  curl "http://localhost:3000/misc/user/unique_addresses"
  ```
  **Response Example**:
  ```json
  [
    { "month": "2023-01", "count": 150 },
    { "month": "2023-02", "count": 200 }
  ]
  ```
- **Error Responses**:
  - `500 Internal Server Error`: If the external API request fails.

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

- `src/misc/misc.module.ts`: Defines the Nest.js module for miscellaneous routes.
- `src/misc/misc.service.ts`: Contains the logic for fetching data from the external API, including token validation.
- `src/misc/misc.controller.ts`: Defines the RESTful endpoints.

### Dependencies

- `@nestjs/core`, `@nestjs/common`: Core Nest.js framework.
- `@nestjs/axios`: For HTTP requests to the external API.
- `rxjs`: For handling asynchronous HTTP responses.

## Usage Notes

- **Base URL**: The service connects to `https://indexer.cauldron.quest` for data. Ensure this external API is accessible.
- **Error Handling**: The API throws standard HTTP errors:
  - `400 Bad Request` for invalid token IDs in `/misc/tx/latest`.
  - `500 Internal Server Error` for failed external API requests.
- **Validation**: The `token` parameter in `/misc/tx/latest` is validated to ensure it’s a 64-character hexadecimal string. Invalid inputs result in a 400 error.
- **Pagination**: The `limit` and `offset` parameters in `/misc/tx/latest` allow flexible pagination, with a default limit of 100 and a maximum of 10,000 to prevent excessive data retrieval.

## Testing

Unit tests for the Misc module are not yet implemented. To add tests:

1. Create a `src/misc/misc.service.spec.ts` file.
2. Mock the `HttpService` using Jest to simulate responses from `https://indexer.cauldron.quest`.
3. Test the `getLatestTxs` and `getUniqueAddresses` methods for correct URL construction, parameter handling, and response processing.

Example test setup:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { MiscService } from './misc.service';
import { of } from 'rxjs';
import { BadRequestException } from '@nestjs/common';

describe('MiscService', () => {
  let service: MiscService;
  let mockHttpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    mockHttpService = { get: jest.fn() } as any;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MiscService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();
    service = module.get<MiscService>(MiscService);
  });

  describe('getLatestTxs', () => {
    it('should fetch latest transactions with parameters', async () => {
      const mockData = [
        {
          txid: '1234567890abcdef',
          blockhash: null,
          timestamp_guess: 1727963400,
        },
      ];
      mockHttpService.get.mockReturnValue(of({ data: mockData }));
      const result = await service.getLatestTxs(
        50,
        10,
        'abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
      );
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/tx/latest',
        {
          params: {
            limit: 50,
            offset: 10,
            token:
              'abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
          },
        },
      );
      expect(result).toEqual(mockData);
    });

    it('should throw BadRequestException for invalid token', async () => {
      await expect(service.getLatestTxs(50, 10, 'invalid')).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('getUniqueAddresses', () => {
    it('should fetch unique addresses', async () => {
      const mockData = [{ month: '2023-01', count: 150 }];
      mockHttpService.get.mockReturnValue(of({ data: mockData }));
      const result = await service.getUniqueAddresses();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/user/unique_addresses',
      );
      expect(result).toEqual(mockData);
    });
  });
});
```

## Contributing

- **Adding Endpoints**: Extend `MiscController` and `MiscService` for new utility routes.
- **Improving Validation**: Enhance token validation in `getLatestTxs` if the external API provides stricter requirements.
- **Error Handling**: Add custom exception filters for specific error cases from the external API, such as rate limits or invalid parameters.
