import { Test, TestingModule } from '@nestjs/testing';
import { BcmrService } from './bcmr.service';
import { HttpService } from '@nestjs/axios';
import { of, throwError } from 'rxjs';
import { BCMRData } from './types';

// Mock BCMR data for testing
const mockBCMRData: BCMRData = {
  description: 'Test description',
  filemeta: { key: 'value' },
  name: 'Test Token',
  token: { id: 'someId' },
  uris: { icon: 'http://example.com/icon.png' },
};

describe('BcmrService', () => {
  let service: BcmrService;
  let mockHttpService: { get: jest.Mock };

  beforeEach(async () => {
    // Define the mock HttpService
    mockHttpService = {
      get: jest.fn(),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BcmrService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();

    service = module.get<BcmrService>(BcmrService);
  });

  // Test for getTokenBCMR with a successful response
  it('should return BCMR data for a given category', async () => {
    const category = 'someCategory';
    const mockResponse = { data: mockBCMRData };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getTokenBCMR(category);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/bcmr/token/${category}`,
    );
    expect(result).toEqual(mockBCMRData);
  });

  // Test for getAllTokenBCMR with a successful response
  it('should return an array of BCMR data for a given category', async () => {
    const category = 'someCategory';
    const mockResponse = { data: [mockBCMRData] };
    mockHttpService.get.mockReturnValue(of(mockResponse));

    const result = await service.getAllTokenBCMR(category);

    expect(mockHttpService.get).toHaveBeenCalledWith(
      `https://indexer.cauldron.quest/bcmr/token/${category}/all`,
    );
    expect(result).toEqual([mockBCMRData]);
  });

  // Test error handling for getTokenBCMR
  it('should throw an error if the HTTP request fails', async () => {
    const category = 'someCategory';
    const errorMessage = 'Network Error';
    mockHttpService.get.mockReturnValue(
      throwError(() => new Error(errorMessage)),
    );

    await expect(service.getTokenBCMR(category)).rejects.toThrow(errorMessage);
  });
});
