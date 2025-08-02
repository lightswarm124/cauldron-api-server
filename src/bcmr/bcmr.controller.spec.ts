import { Test, TestingModule } from '@nestjs/testing';
import { BcmrController } from './bcmr.controller';
import { BcmrService } from './bcmr.service';
import { BCMRData } from './types';

// Mock BCMR data for testing
const mockBCMRData: BCMRData = {
  description: 'Test description',
  filemeta: { key: 'value' },
  name: 'Test Token',
  token: { id: 'someId' },
  uris: { icon: 'http://example.com/icon.png' },
};

describe('BcmrController', () => {
  let controller: BcmrController;
  let mockBcmrService: {
    getTokenBCMR: jest.Mock;
    getAllTokenBCMR: jest.Mock;
  };

  beforeEach(async () => {
    // Define the mock BcmrService
    mockBcmrService = {
      getTokenBCMR: jest.fn(),
      getAllTokenBCMR: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BcmrController],
      providers: [{ provide: BcmrService, useValue: mockBcmrService }],
    }).compile();

    controller = module.get<BcmrController>(BcmrController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  // Test for getTokenBCMR
  it('should return BCMR data for a given category', async () => {
    const category = 'someCategory';
    mockBcmrService.getTokenBCMR.mockResolvedValue(mockBCMRData);

    const result = await controller.getTokenBCMR(category);

    expect(mockBcmrService.getTokenBCMR).toHaveBeenCalledWith(category);
    expect(result).toEqual(mockBCMRData);
  });

  // Test for getAllTokenBCMR
  it('should return an array of BCMR data for a given category', async () => {
    const category = 'someCategory';
    mockBcmrService.getAllTokenBCMR.mockResolvedValue([mockBCMRData]);

    const result = await controller.getAllTokenBCMR(category);

    expect(mockBcmrService.getAllTokenBCMR).toHaveBeenCalledWith(category);
    expect(result).toEqual([mockBCMRData]);
  });
});
