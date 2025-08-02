# BCMR API Documentation

This document provides an overview of the BCMR (Bitcoin Cash Metadata Registry) API routes implemented in the Nest.js application. The BCMR API is designed to fetch metadata associated with Bitcoin Cash tokens, as provided by the external `indexer.cauldron.quest` service.

## Overview

The BCMR module exposes endpoints to retrieve metadata for Bitcoin Cash tokens, identified by their `category` (typically a token ID). The module is built using Nest.js and integrates with an external API (`https://indexer.cauldron.quest/bcmr`) to fetch token metadata. It includes a controller, service, and type definitions to ensure type-safe interactions.

### Module Structure

- **Module**: `BcmrModule` (`src/bcmr/bcmr.module.ts`)
  - Registers the `BcmrService` and `BcmrController`, and imports `HttpModule` for external HTTP requests.
- **Service**: `BcmrService` (`src/bcmr/bcmr.service.ts`)
  - Handles HTTP requests to the external BCMR API.
- **Controller**: `BcmrController` (`src/bcmr/bcmr.controller.ts`)
  - Defines RESTful endpoints for accessing BCMR data.
- **Types**: `BCMRData` (`src/bcmr/types.ts`)
  - Defines the structure of the BCMR metadata response.

## Endpoints

The BCMR API is accessible under the `/bcmr` route prefix. The following endpoints are available:

### 1. GET /bcmr/token/:category

- **Description**: Retrieves the latest BCMR metadata for a specific token identified by its `category` (token ID).
- **Parameters**:
  - `category` (path, required): The token ID (e.g., a 64-character hexadecimal string).
- **Response**: A `BCMRData` object containing:
  - `description`: A string describing the token.
  - `filemeta`: Metadata about the file (arbitrary key-value pairs).
  - `name`: The token’s name.
  - `token`: Token-specific metadata (arbitrary key-value pairs).
  - `uris`: URIs associated with the token (e.g., icon, website).
- **Example**:
  ```bash
  curl http://localhost:3000/bcmr/token/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890
  ```
  **Response Example**:
  ```json
  {
    "description": "Example Token",
    "filemeta": { "version": "1.0" },
    "name": "ExampleToken",
    "token": { "symbol": "EXT" },
    "uris": { "icon": "https://example.com/icon.png" }
  }
  ```

### 2. GET /bcmr/token/:category/all

- **Description**: Retrieves all historical BCMR metadata entries for a specific token identified by its `category`.
- **Parameters**:
  - `category` (path, required): The token ID (e.g., a 64-character hexadecimal string).
- **Response**: An array of `BCMRData` objects, each representing a historical metadata entry for the token.
- **Example**:
  ```bash
  curl http://localhost:3000/bcmr/token/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890/all
  ```
  **Response Example**:
  ```json
  [
    {
      "description": "Example Token v1",
      "filemeta": { "version": "1.0" },
      "name": "ExampleToken",
      "token": { "symbol": "EXT" },
      "uris": { "icon": "https://example.com/icon-v1.png" }
    },
    {
      "description": "Example Token v2",
      "filemeta": { "version": "2.0" },
      "name": "ExampleToken",
      "token": { "symbol": "EXT" },
      "uris": { "icon": "https://example.com/icon-v2.png" }
    }
  ]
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

- `src/bcmr/bcmr.module.ts`: Defines the Nest.js module for BCMR routes.
- `src/bcmr/bcmr.service.ts`: Contains the logic for fetching BCMR data from the external API.
- `src/bcmr/bcmr.controller.ts`: Defines the RESTful endpoints.
- `src/bcmr/types.ts`: TypeScript interfaces for BCMR data.

### Dependencies

- `@nestjs/core`, `@nestjs/common`: Core Nest.js framework.
- `@nestjs/axios`: For HTTP requests to the external BCMR API.
- `rxjs`: For handling asynchronous HTTP responses.

## Usage Notes

- **Base URL**: The service connects to `https://indexer.cauldron.quest/bcmr` for data. Ensure this external API is accessible.
- **Error Handling**: The API throws standard HTTP errors (e.g., 500 for server errors) if the external API request fails.
- **Validation**: The `category` parameter should be a valid token ID (typically a 64-character hexadecimal string). Invalid inputs may result in errors from the external API.

## Testing

Unit tests for the BCMR module are not yet implemented. To add tests:

1. Create a `src/bcmr/bcmr.service.spec.ts` file.
2. Mock the `HttpService` using Jest to simulate responses from `https://indexer.cauldron.quest/bcmr`.
3. Test the `getTokenBCMR` and `getAllTokenBCMR` methods for correct URL construction and response handling.

Example test setup:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { BcmrService } from './bcmr.service';
import { of } from 'rxjs';

describe('BcmrService', () => {
  let service: BcmrService;
  let mockHttpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    mockHttpService = { get: jest.fn() } as any;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BcmrService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();
    service = module.get<BcmrService>(BcmrService);
  });

  it('should fetch token BCMR data', async () => {
    const mockData = {
      description: 'Test',
      filemeta: {},
      name: 'TestToken',
      token: {},
      uris: {},
    };
    mockHttpService.get.mockReturnValue(of({ data: mockData }));
    const result = await service.getTokenBCMR('testCategory');
    expect(mockHttpService.get).toHaveBeenCalledWith(
      'https://indexer.cauldron.quest/bcmr/token/testCategory',
    );
    expect(result).toEqual(mockData);
  });
});
```

## Contributing

- **Adding Endpoints**: Extend `BcmrController` and `BcmrService` for new BCMR-related routes.
- **Improving Types**: Refine `BCMRData` if the external API provides more specific metadata structures.
- **Error Handling**: Add custom exception filters for specific error cases from the external API.
