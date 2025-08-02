# Cauldron API Server Documentation

This document provides an overview of the Cauldron API routes implemented in the Nest.js application. The Cauldron API is designed to interact with the Cauldron indexer, providing data on contracts, pools, prices, value locked, token volumes, and candlestick price data for Bitcoin Cash tokens. The module integrates with the external API at `https://indexer.cauldron.quest/cauldron` to fetch this data.

## Overview

The Cauldron module exposes a set of RESTful endpoints to retrieve various metrics and data related to Bitcoin Cash tokens and their associated contracts and pools. It is built using Nest.js and includes a controller, service, type definitions, and DTOs (Data Transfer Objects) for parameter validation and type-safe interactions.

### Module Structure

- **Module**: `CauldronModule` (`src/cauldron/cauldron.module.ts`)
  - Registers the `CauldronService` and `CauldronController`, and imports `HttpModule` for external HTTP requests.
- **Service**: `CauldronService` (`src/cauldron/cauldron.service.ts`)
  - Handles HTTP requests to the external Cauldron API.
- **Controller**: `CauldronController` (`src/cauldron/cauldron.controller.ts`)
  - Defines RESTful endpoints for accessing Cauldron data.
- **Types**: `src/cauldron/types.ts`
  - Defines TypeScript interfaces for response data (e.g., `ContractCount`, `ActivePoolsResponse`, `CandlesticksResponse`).
- **DTOs**: `src/cauldron/dto/*.ts`
  - Defines validation schemas for query parameters (e.g., `GetActivePoolsDto`, `GetCandlesticksDto`).

## Endpoints

The Cauldron API is accessible under the `/cauldron` route prefix. The following endpoints are available:

### 1. GET /cauldron/contract/count

- **Description**: Retrieves the total count of active and ended Cauldron contracts across all tokens.
- **Parameters**: None.
- **Response**: A `ContractCount` object containing:
  - `active`: Number of active contracts.
  - `ended`: Number of ended contracts.
- **Example**:
  ```bash
  curl http://localhost:3000/cauldron/contract/count
  ```
  **Response Example**:
  ```json
  {
    "active": 100,
    "ended": 10
  }
  ```

### 2. GET /cauldron/contract/count/:token

- **Description**: Retrieves the count of active and ended Cauldron contracts for a specific token.
- **Parameters**:
  - `token` (path, required): The token ID (e.g., a 64-character hexadecimal string).
- **Response**: A `ContractCount` object containing:
  - `active`: Number of active contracts for the token.
  - `ended`: Number of ended contracts for the token.
- **Example**:
  ```bash
  curl http://localhost:3000/cauldron/contract/count/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890
  ```
  **Response Example**:
  ```json
  {
    "active": 50,
    "ended": 5
  }
  ```

### 3. GET /cauldron/pool/active

- **Description**: Retrieves a list of active pools, optionally filtered by token or public key hash (pkh).
- **Parameters**:
  - `token` (query, optional): The token ID (e.g., a 64-character hexadecimal string).
  - `pkh` (query, optional): The public key hash to filter pools by owner.
- **Response**: An `ActivePoolsResponse` object containing:
  - `active`: An array of `Pool` objects, each with:
    - `owner_p2pkh_addr`: The owner’s Bitcoin Cash address.
    - `owner_pkh`: The owner’s public key hash.
    - `sats`: Satoshis locked in the pool.
    - `token_id`: The token ID.
    - `tokens`: Number of tokens locked.
    - `tx_pos`: Transaction position.
    - `txid`: Transaction ID.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/pool/active?token=abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890&pkh=36c0020dd39e7cd66c21f237dc53d384661a557f"
  ```
  **Response Example**:
  ```json
  {
    "active": [
      {
        "owner_p2pkh_addr": "bitcoincash:zqmvqqsd6w08e4nvy8er0hzn6wzxvxj40u7tlk8wl3",
        "owner_pkh": "36c0020dd39e7cd66c21f237dc53d384661a557f",
        "sats": 776661580,
        "token_id": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
        "tokens": 16,
        "tx_pos": 0,
        "txid": "94a933a0fa55093a0965eb867f1b9cac2bb07488ced4825bc31f86c9371f76aa"
      }
    ]
  }
  ```

### 4. GET /cauldron/pool/aggregated_apy

- **Description**: Retrieves the aggregated Annual Percentage Yield (APY) for pools, optionally filtered by token, public key hash, and time range.
- **Parameters**:
  - `token` (query, optional): The token ID.
  - `pkh` (query, optional): The public key hash to filter pools.
  - `start` (query, optional): Unix timestamp for the start of the period.
  - `end` (query, optional): Unix timestamp for the end of the period.
- **Response**: An `AggregatedApyResponse` object containing:
  - `apy`: The aggregated APY as a string (e.g., "10.00").
  - `pools`: Number of pools considered in the calculation.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/pool/aggregated_apy?token=abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890&start=123456&end=789012"
  ```
  **Response Example**:
  ```json
  {
    "apy": "10.00",
    "pools": 100
  }
  ```

### 5. GET /cauldron/price/:token/current

- **Description**: Retrieves the current price for a specific token.
- **Parameters**:
  - `token` (path, required): The token ID.
- **Response**: A `CurrentPrice` object containing:
  - `price`: The current price in satoshis per token.
- **Example**:
  ```bash
  curl http://localhost:3000/cauldron/price/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890/current
  ```
  **Response Example**:
  ```json
  {
    "price": 1000
  }
  ```

### 6. GET /cauldron/valuelocked

- **Description**: Retrieves the total value locked (TVL) across all Cauldron pools at a specific time.
- **Parameters**:
  - `time` (query, optional): Unix timestamp to query the TVL (defaults to current time).
- **Response**: A `TotalValueLocked` object containing:
  - `satoshis`: Total satoshis locked.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/valuelocked?time=123456"
  ```
  **Response Example**:
  ```json
  {
    "satoshis": 1459676788
  }
  ```

### 7. GET /cauldron/valuelocked/:token

- **Description**: Retrieves the value locked for a specific token at a specific time.
- **Parameters**:
  - `token` (path, required): The token ID.
  - `time` (query, optional): Unix timestamp to query the value locked (defaults to current time).
- **Response**: A `TokenValueLocked` object containing:
  - `satoshis`: Satoshis locked for the token.
  - `token_amount`: Number of tokens locked.
  - `token_id`: The token ID.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/valuelocked/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890?time=123456"
  ```
  **Response Example**:
  ```json
  {
    "satoshis": 1459676788,
    "token_amount": 19,
    "token_id": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890"
  }
  ```

### 8. GET /cauldron/tokens/list_by_volume

- **Description**: Retrieves a list of tokens sorted by trade volume.
- **Parameters**: None.
- **Response**: An array of `TokenListItem` objects, each containing:
  - `token_id`: The token ID.
  - `name`: Token name (nullable).
  - `ticker`: Token ticker symbol (nullable).
  - `trade_volume`: Total trade volume.
- **Example**:
  ```bash
  curl http://localhost:3000/cauldron/tokens/list_by_volume
  ```
  **Response Example**:
  ```json
  [
    {
      "token_id": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
      "name": "TokenA",
      "ticker": "TKA",
      "trade_volume": 1000
    },
    {
      "token_id": "0987654321fedcba0987654321fedcba0987654321fedcba0987654321fedcba",
      "name": "TokenB",
      "ticker": "TKB",
      "trade_volume": 500
    }
  ]
  ```

### 9. GET /cauldron/tokens/search_by_volume

- **Description**: Searches for tokens by volume based on a query string (e.g., token name or ticker).
- **Parameters**:
  - `search_query` (query, required): The search term for filtering tokens.
- **Response**: An array of `SearchByVolumeResponse` objects, each containing:
  - `token_id`: The token ID.
  - `name`: Token name (nullable).
  - `ticker`: Token ticker symbol (nullable).
  - `trade_volume`: Total trade volume.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/tokens/search_by_volume?search_query=TokenA"
  ```
  **Response Example**:
  ```json
  [
    {
      "token_id": "abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
      "name": "TokenA",
      "ticker": "TKA",
      "trade_volume": 1000
    }
  ]
  ```

### 10. GET /cauldron/price/:token/candlesticks

- **Description**: Retrieves candlestick price data for a specific token, aggregated by time intervals.
- **Parameters**:
  - `token` (path, required): The token ID.
  - `start` (query, optional): Unix timestamp for the start of the period (defaults to server-defined, typically 30 days ago).
  - `end` (query, optional): Unix timestamp for the end of the period (defaults to server-defined, typically now).
  - `stepsize` (query, optional): Seconds per interval for aggregating price data (defaults to server-defined, typically 3600 seconds).
- **Response**: A `CandlesticksResponse` object containing:
  - `candlesticks`: An array of `CandlestickData` objects, each with:
    - `time`: Unix timestamp of the interval start.
    - `open`: Opening price in satoshis per token.
    - `close`: Closing price in satoshis per token.
    - `high`: Highest price in the interval.
    - `low`: Lowest price in the interval.
    - `volume_sats`: Total satoshis traded.
    - `volume_tokens`: Total tokens traded.
    - `transaction_count`: Number of transactions.
- **Example**:
  ```bash
  curl "http://localhost:3000/cauldron/price/abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890/candlesticks?start=1727963300&end=1727964500&stepsize=3600"
  ```
  **Response Example**:
  ```json
  {
    "candlesticks": [
      {
        "time": 1727963300,
        "open": 40.0,
        "close": 60.0,
        "high": 60.0,
        "low": 40.0,
        "volume_sats": 200000,
        "volume_tokens": 4000,
        "transaction_count": 2
      },
      {
        "time": 1727963900,
        "open": 80.0,
        "close": 100.0,
        "high": 100.0,
        "low": 80.0,
        "volume_sats": 360000,
        "volume_tokens": 4000,
        "transaction_count": 2
      }
    ]
  }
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

- `src/cauldron/cauldron.module.ts`: Defines the Nest.js module for Cauldron routes.
- `src/cauldron/cauldron.service.ts`: Contains the logic for fetching Cauldron data from the external API.
- `src/cauldron/cauldron.controller.ts`: Defines the RESTful endpoints.
- `src/cauldron/types.ts`: TypeScript interfaces for response data.
- `src/cauldron/dto/*.ts`: DTOs for validating query parameters.

### Dependencies

- `@nestjs/core`, `@nestjs/common`: Core Nest.js framework.
- `@nestjs/axios`: For HTTP requests to the external Cauldron API.
- `rxjs`: For handling asynchronous HTTP responses.

## Usage Notes

- **Base URL**: The service connects to `https://indexer.cauldron.quest/cauldron` for data. Ensure this external API is accessible.
- **Error Handling**: The API throws standard HTTP errors (e.g., 500 for server errors) if the external API request fails. Specific errors (e.g., invalid token IDs) are handled by the external API.
- **Validation**: Token IDs should be valid 64-character hexadecimal strings. Timestamps should be valid Unix timestamps. Invalid inputs may result in errors from the external API.
- **Optional Parameters**: Parameters like `start`, `end`, `stepsize`, `token`, `pkh`, and `time` are optional where specified, using server-side defaults when omitted.

## Testing

Unit tests for the Cauldron module are implemented in:

- `src/cauldron/cauldron.controller.spec.ts`: Tests the controller logic with a mocked `CauldronService`.
- `src/cauldron/cauldron.service.spec.ts`: Tests the service logic with a mocked `HttpService`.

To run tests:

```bash
npm run test
```

Example test setup for the service:

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { CauldronService } from './cauldron.service';
import { of } from 'rxjs';
import { mockCandlesticks } from './mock.data';

describe('CauldronService', () => {
  let service: CauldronService;
  let mockHttpService: jest.Mocked<HttpService>;

  beforeEach(async () => {
    mockHttpService = { get: jest.fn() } as any;
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CauldronService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();
    service = module.get<CauldronService>(CauldronService);
  });

  it('should fetch candlestick data', async () => {
    mockHttpService.get.mockReturnValue(of({ data: mockCandlesticks }));
    const result = await service.getCandlesticks(
      'testToken',
      1727963300,
      1727964500,
      3600,
    );
    expect(mockHttpService.get).toHaveBeenCalledWith(
      'https://indexer.cauldron.quest/cauldron/price/testToken/candlesticks',
      { params: { start: 1727963300, end: 1727964500, stepsize: 3600 } },
    );
    expect(result).toEqual(mockCandlesticks);
  });
});
```

## Contributing

- **Adding Endpoints**: Extend `CauldronController` and `CauldronService` for new Cauldron-related routes.
- **Improving Types**: Refine interfaces in `types.ts` if the external API provides more specific data structures.
- **Error Handling**: Add custom exception filters for specific error cases (e.g., invalid token IDs or timestamps).
- **Validation**: Enhance DTOs to include stricter validation (e.g., regex for token IDs).
