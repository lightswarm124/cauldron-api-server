# Cauldron DEX API Server

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

## Overview

The Cauldron DEX API Server is a Nest.js-based application that provides a RESTful interface for accessing data from the Cauldron Decentralized Exchange (DEX) ecosystem. It acts as an intermediary, fetching data from the external API at `https://indexer.cauldron.quest` and exposing it through well-structured endpoints. The server is organized into modular components for different data types, including token metadata, price data, transactions, and user metrics, making it a robust tool for developers building applications on Bitcoin Cash.

### Purpose

This project serves as a backend API for applications needing data on:

- **Token Metadata**: Bitcoin Cash Metadata Registry (BCMR) data for tokens.
- **Price Data**: Historical and current price information via Oracle and candlestick endpoints.
- **Transactions**: Recent transaction data for the DEX.
- **Contracts and Pools**: Information on Cauldron contracts, active pools, and value locked.
- **User Metrics**: Unique user addresses interacting with the DEX.

### Key Features

- Modular API structure with separate routes for Cauldron, BCMR, Oracle, and Misc data.
- TypeScript-based with strong typing for request and response data.
- Integration with `https://indexer.cauldron.quest` for real-time data retrieval.
- Built-in validation and error handling for robust API interactions.

## Project Structure

The project is organized into the following main modules, each with its own detailed documentation:

- **Cauldron (`src/cauldron`)**: Handles data related to contracts, pools, prices, value locked, and candlestick data for tokens. See `docs/cauldron.md` for details.
- **BCMR (`src/bcmr`)**: Manages Bitcoin Cash Metadata Registry data for tokens. See `docs/bcmr.md` for details.
- **Oracle (`src/oracle`)**: Provides historical and closest price data for tokens via the Delphi oracle. See `docs/oracle.md` for details.
- **Misc (`src/misc`)**: Covers miscellaneous endpoints for recent transactions and unique user addresses. See `docs/misc.md` for details.

Each module includes:

- A **module** file defining dependencies and providers.
- A **service** file handling business logic and external API calls.
- A **controller** file defining RESTful endpoints.
- **Type definitions** for response data.
- **DTOs** (Data Transfer Objects) for query parameter validation (where applicable).

## Getting Started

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

### Running the Application

Run the server in different modes:

```bash
# Development mode with hot-reloading
npm run start:dev

# Production mode
npm run start:prod
```

The API will be available at `http://localhost:3000` (or your configured port).

### Running Tests

The project includes unit and end-to-end (e2e) tests:

```bash
# Unit tests
npm run test

# End-to-end tests
npm run test:e2e

# Test coverage
npm run test:cov
```

Tests use Jest and mock the `HttpService` to isolate external dependencies.

## API Routes

The API is organized into four main route prefixes:

- **`/cauldron`**: Endpoints for contract counts, active pools, APY, prices, value locked, token volumes, and candlestick data.
- **`/bcmr`**: Endpoints for retrieving token metadata.
- **`/oracle`**: Endpoints for fetching price history and closest price data.
- **`/misc`**: Endpoints for recent transactions and unique user addresses.

For detailed endpoint descriptions, parameters, and response formats, refer to the module-specific READMEs in the `docs/` directory:

- `docs/cauldron.md`
- `docs/bcmr.md`
- `docs/oracle.md`
- `docs/misc.md`

## Dependencies

- `@nestjs/core`, `@nestjs/common`: Core Nest.js framework.
- `@nestjs/axios`: For HTTP requests to the external API.
- `rxjs`: For handling asynchronous HTTP responses.
- `class-validator`: For query parameter validation in DTOs.

## Deployment

For production deployment, optimize and configure the application as described in the [NestJS Deployment Documentation](https://docs.nestjs.com/deployment). For a streamlined cloud deployment, use [NestJS Mau](https://mau.nestjs.com) to deploy to AWS:

```bash
npm install -g @nestjs/mau
mau deploy
```

## Contributing

- **Adding Endpoints**: Extend the relevant module’s controller and service files.
- **Improving Types**: Refine TypeScript interfaces in `types.ts` files based on API response structures.
- **Testing**: Add or update tests in `*.spec.ts` files to maintain coverage.
- **Documentation**: Update module-specific READMEs or this root README for new features.

## Support

This project is MIT-licensed and open-source. For support, join the [NestJS Discord channel](https://discord.gg/G7Qnnhy) or refer to [NestJS Support Documentation](https://docs.nestjs.com/support).

## Stay in Touch

- Website: [https://nestjs.com](https://nestjs.com/)
- Twitter: [@nestframework](https://twitter.com/nestframework)
