import { Test, TestingModule } from '@nestjs/testing';
import { OracleController } from './oracle.controller';
import { OracleService } from './oracle.service';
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

describe('OracleController', () => {
  let controller: OracleController;
  let mockOracleService: {
    getOracleHistory: jest.Mock;
    getClosestOraclePrice: jest.Mock;
  };

  beforeEach(async () => {
    // Define the mock OracleService
    mockOracleService = {
      getOracleHistory: jest.fn(),
      getClosestOraclePrice: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OracleController],
      providers: [{ provide: OracleService, useValue: mockOracleService }],
    }).compile();

    controller = module.get<OracleController>(OracleController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // Test for getOracleHistory with all parameters
  it('should return oracle history for a given token and parameters', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const start = 1620000000;
    const end = 1620003600;
    const stepsize = 3600;
    mockOracleService.getOracleHistory.mockResolvedValue(mockHistory);

    const result = await controller.getOracleHistory(
      token,
      start,
      end,
      stepsize,
    );

    expect(mockOracleService.getOracleHistory).toHaveBeenCalledWith(
      token,
      start,
      end,
      stepsize,
    );
    expect(result).toEqual(mockHistory);
  });

  // Test for getOracleHistory without optional parameters
  it('should return oracle history for a given token without optional parameters', async () => {
    const token =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    mockOracleService.getOracleHistory.mockResolvedValue(mockHistory);

    const result = await controller.getOracleHistory(token);

    expect(mockOracleService.getOracleHistory).toHaveBeenCalledWith(
      token,
      undefined,
      undefined,
      undefined,
    );
    expect(result).toEqual(mockHistory);
  });

  // Test for getClosestOraclePrice
  it('should return the closest oracle price for a given token and timestamp', async () => {
    const tokenId =
      'b79bfc8246b5fc4707e7c7dedcb6619ef1ab91f494a790c20b0f4c422ed95b92';
    const timestamp = 1620000000;
    mockOracleService.getClosestOraclePrice.mockResolvedValue(mockClosest);

    const result = await controller.getClosestOraclePrice(tokenId, timestamp);

    expect(mockOracleService.getClosestOraclePrice).toHaveBeenCalledWith(
      tokenId,
      timestamp,
    );
    expect(result).toEqual(mockClosest);
  });
});
