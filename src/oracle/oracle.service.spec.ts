import { Test, TestingModule } from '@nestjs/testing';
import { OracleService } from './oracle.service';
import { HttpService } from '@nestjs/axios';
import { of, throwError } from 'rxjs';
import { OracleHistoryResponse, OracleClosestResponse } from './types';

// Mock data for testing
const mockHistory: OracleHistoryResponse = [
  { timestamp: 1620000000, price: 100 },
  { timestamp: 1620003600, price: 105 },
];
const mockClosest: OracleClosestResponse = {
  timestamp: 1620000000,
  price: 100,
};

describe('OracleService', () => {
  let service: OracleService;
  let mockHttpService: { get: jest.Mock };

  beforeEach(async () => {
    // Define the mock HttpService
    mockHttpService = {
      get: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OracleService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();

    service = module.get<OracleService>(OracleService);
  });

  // Test for getOracleHistory with only token
  it('should return history for a given token', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const mockResponse = { data: mockHistory };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getOracleHistory(token);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/oracle/delphi/${token}/history`,
      { params: {} },
    );
    expect(result).toEqual(mockHistory);
  });

  // Test for getOracleHistory with token and start
  it('should return history for a given token and start', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const start = 1620000000;
    const mockResponse = { data: mockHistory };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getOracleHistory(token, start);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/oracle/delphi/${token}/history`,
      { params: { start } },
    );
    expect(result).toEqual(mockHistory);
  });

  // Test for getOracleHistory with all parameters
  it('should return history for a given token with all parameters', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const start = 1620000000;
    const end = 1620003600;
    const stepsize = 3600;
    const mockResponse = { data: mockHistory };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getOracleHistory(token, start, end, stepsize);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/oracle/delphi/${token}/history`,
      { params: { start, end, stepsize } },
    );
    expect(result).toEqual(mockHistory);
  });

  // Test error handling for getOracleHistory
  it('should throw an error if the HTTP request fails for history', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const errorMessage = 'Network Error';
    mockHttpService.get.mockReturnValue(
      throwError(() => new Error(errorMessage)),
    );

    await expect(service.getOracleHistory(token)).rejects.toThrow(errorMessage);
  });

  // Test for getClosestOraclePrice
  it('should return the closest oracle price for a given token and timestamp', async () => {
    const tokenId =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const timestamp = 1620000000;
    const mockResponse = { data: mockClosest };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getClosestOraclePrice(tokenId, timestamp);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/oracle/delphi/closest`,
      { params: { token_id: tokenId, timestamp } },
    );
    expect(result).toEqual(mockClosest);
  });

  // Test error handling for getClosestOraclePrice
  it('should throw an error if the HTTP request fails for closest price', async () => {
    const tokenId =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const timestamp = 1620000000;
    const errorMessage = 'Network Error';
    mockHttpService.get.mockReturnValue(
      throwError(() => new Error(errorMessage)),
    );

    await expect(
      service.getClosestOraclePrice(tokenId, timestamp),
    ).rejects.toThrow(errorMessage);
  });
});
