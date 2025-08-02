import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { CauldronService } from './cauldron.service';
import { of, throwError } from 'rxjs';
import { AxiosResponse } from 'axios';
import {
  mockContractCount,
  mockActivePools,
  mockAggregatedApy,
  mockCurrentPrice,
  mockTotalValueLocked,
  mockTokenValueLocked,
  mockTokenList,
  mockSearchByVolume,
} from './mock.data';

describe('CauldronService', () => {
  let service: CauldronService;
  let mockHttpService: jest.Mocked<HttpService>;

  // Helper function to create mock AxiosResponse
  const createMockResponse = <T>(data: T): AxiosResponse<T> => ({
    data,
    status: 200,
    statusText: 'OK',
    headers: {},
    config: {
      headers: { undefined },
    },
  });

  beforeEach(async () => {
    // Create a mock for HttpService
    mockHttpService = {
      get: jest.fn(),
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CauldronService,
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();

    service = module.get<CauldronService>(CauldronService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getContractCount', () => {
    it('should return contract count without token', async () => {
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockContractCount)),
      );
      const result = await service.getContractCount();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/contract/count',
      );
      expect(result).toEqual(mockContractCount);
    });

    it('should return contract count for a specific token', async () => {
      const token = 'someToken';
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockContractCount)),
      );
      const result = await service.getContractCount(token);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        `https://indexer.cauldron.quest/cauldron/contract/count/${token}`,
      );
      expect(result).toEqual(mockContractCount);
    });

    it('should throw an error if the request fails', async () => {
      mockHttpService.get.mockReturnValue(
        throwError(() => new Error('Network Error')),
      );
      await expect(service.getContractCount()).rejects.toThrow('Network Error');
    });
  });

  describe('getActivePools', () => {
    it('should return active pools without parameters', async () => {
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockActivePools)),
      );
      const result = await service.getActivePools();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/pool/active',
        { params: {} },
      );
      expect(result).toEqual(mockActivePools);
    });

    it('should return active pools with token and pkh', async () => {
      const token = 'someToken';
      const pkh = 'somePkh';
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockActivePools)),
      );
      const result = await service.getActivePools(token, pkh);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/pool/active',
        { params: { token, pkh } },
      );
      expect(result).toEqual(mockActivePools);
    });
  });

  describe('getAggregatedApy', () => {
    it('should return aggregated APY without parameters', async () => {
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockAggregatedApy)),
      );
      const result = await service.getAggregatedApy();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/pool/aggregated_apy',
        { params: {} },
      );
      expect(result).toEqual(mockAggregatedApy);
    });

    it('should return aggregated APY with all parameters', async () => {
      const token = 'someToken';
      const pkh = 'somePkh';
      const start = 123456;
      const end = 789012;
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockAggregatedApy)),
      );
      const result = await service.getAggregatedApy(token, pkh, start, end);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/pool/aggregated_apy',
        {
          params: {
            token,
            pkh,
            start: '123456',
            end: '789012',
          },
        },
      );
      expect(result).toEqual(mockAggregatedApy);
    });
  });

  describe('getCurrentPrice', () => {
    it('should return current price for a token', async () => {
      const token = 'someToken';
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockCurrentPrice)),
      );
      const result = await service.getCurrentPrice(token);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        `https://indexer.cauldron.quest/cauldron/price/${token}/current`,
      );
      expect(result).toEqual(mockCurrentPrice);
    });
  });

  describe('getTotalValueLocked', () => {
    it('should return total value locked without time', async () => {
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockTotalValueLocked)),
      );
      const result = await service.getTotalValueLocked();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/valuelocked',
        { params: {} },
      );
      expect(result).toEqual(mockTotalValueLocked);
    });

    it('should return total value locked with time', async () => {
      const time = 123456;
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockTotalValueLocked)),
      );
      const result = await service.getTotalValueLocked(time);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/valuelocked',
        { params: { time: '123456' } },
      );
      expect(result).toEqual(mockTotalValueLocked);
    });
  });

  describe('getTokenValueLocked', () => {
    it('should return token value locked without time', async () => {
      const token = 'someToken';
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockTokenValueLocked)),
      );
      const result = await service.getTokenValueLocked(token);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        `https://indexer.cauldron.quest/cauldron/valuelocked/${token}`,
        { params: {} },
      );
      expect(result).toEqual(mockTokenValueLocked);
    });

    it('should return token value locked with time', async () => {
      const token = 'someToken';
      const time = 123456;
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockTokenValueLocked)),
      );
      const result = await service.getTokenValueLocked(token, time);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        `https://indexer.cauldron.quest/cauldron/valuelocked/${token}`,
        { params: { time: '123456' } },
      );
      expect(result).toEqual(mockTokenValueLocked);
    });
  });

  describe('listTokensByVolume', () => {
    it('should return a list of tokens by volume', async () => {
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockTokenList)),
      );
      const result = await service.listTokensByVolume();
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/tokens/list_by_volume',
      );
      expect(result).toEqual(mockTokenList);
    });
  });

  describe('searchTokensByVolume', () => {
    it('should return search results for tokens by volume', async () => {
      const searchQuery = 'someQuery';
      mockHttpService.get.mockReturnValue(
        of(createMockResponse(mockSearchByVolume)),
      );
      const result = await service.searchTokensByVolume(searchQuery);
      expect(mockHttpService.get).toHaveBeenCalledWith(
        'https://indexer.cauldron.quest/cauldron/tokens/search_by_volume',
        { params: { search_query: searchQuery } },
      );
      expect(result).toEqual(mockSearchByVolume);
    });
  });
});
