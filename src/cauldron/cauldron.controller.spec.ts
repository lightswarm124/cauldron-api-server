// src/cauldron/cauldron.controller.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { CauldronController } from './cauldron.controller';
import { CauldronService } from './cauldron.service';
import {
  mockContractCount,
  mockActivePools,
  mockCurrentPrice,
  mockTotalValueLocked,
  mockTokenValueLocked,
  mockAggregatedApy,
  mockTokenList,
  mockSearchByVolume,
  mockCandlesticks,
  tokenID,
} from './mock.data';
import { GetSearchByVolumeDto } from './dto/get-search-by-volume.dto';
import { GetActivePoolsDto } from './dto/get-active-pools.dto';
import { GetAggregatedApyDto } from './dto/get-aggregated-apy.dto';
import { GetCandlesticksDto } from './dto/get-candlesticks.dto';
import { CandlesticksResponse } from './types';

const mockCauldronService = {
  getContractCount: jest.fn(),
  getActivePools: jest.fn(),
  getAggregatedApy: jest.fn(),
  getCurrentPrice: jest.fn(),
  getTotalValueLocked: jest.fn(),
  getTokenValueLocked: jest.fn(),
  listTokensByVolume: jest.fn(),
  searchTokensByVolume: jest.fn(),
  getCandlesticks: jest.fn(),
};

describe('CauldronController', () => {
  let controller: CauldronController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CauldronController],
      providers: [{ provide: CauldronService, useValue: mockCauldronService }],
    }).compile();

    controller = module.get<CauldronController>(CauldronController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getTotalContractCount', () => {
    it('should return total contract count', async () => {
      mockCauldronService.getContractCount.mockResolvedValue(mockContractCount);
      const result = await controller.getTotalContractCount();
      console.log('Result for getTotalContractCount:', result);
      expect(mockCauldronService.getContractCount).toHaveBeenCalledWith(
        undefined,
      );
      expect(result).toEqual(mockContractCount);
    });
  });

  describe('getContractCountForToken', () => {
    it('should return contract count for a token', async () => {
      const token = tokenID;
      mockCauldronService.getContractCount.mockResolvedValue(mockContractCount);
      const result = await controller.getContractCountForToken(token);
      console.log('Result for getContractCountForToken:', result);
      expect(mockCauldronService.getContractCount).toHaveBeenCalledWith(token);
      expect(result).toEqual(mockContractCount);
    });
  });

  describe('getActivePools', () => {
    it('should return active pools with query parameters', async () => {
      const query: GetActivePoolsDto = { token: tokenID, pkh: 'testPkh' };
      mockCauldronService.getActivePools.mockResolvedValue(mockActivePools);
      const result = await controller.getActivePools(query);
      console.log('Result for getActivePools:', result);
      expect(mockCauldronService.getActivePools).toHaveBeenCalledWith(
        query.token,
        query.pkh,
      );
      expect(result).toEqual(mockActivePools);
    });
  });

  describe('getAggregatedApy', () => {
    it('should return aggregated APY with query parameters', async () => {
      const query: GetAggregatedApyDto = {
        token: tokenID,
        pkh: 'testPkh',
        start: 123,
        end: 456,
      };
      mockCauldronService.getAggregatedApy.mockResolvedValue(mockAggregatedApy);
      const result = await controller.getAggregatedApy(query);
      console.log('Result for getAggregatedApy:', result);
      expect(mockCauldronService.getAggregatedApy).toHaveBeenCalledWith(
        query.token,
        query.pkh,
        query.start,
        query.end,
      );
      expect(result).toEqual(mockAggregatedApy);
    });
  });

  describe('getCurrentPrice', () => {
    it('should return current price for a token', async () => {
      const token = tokenID;
      mockCauldronService.getCurrentPrice.mockResolvedValue(mockCurrentPrice);
      const result = await controller.getCurrentPrice(token);
      console.log('Result for getCurrentPrice:', result);
      expect(mockCauldronService.getCurrentPrice).toHaveBeenCalledWith(token);
      expect(result).toEqual(mockCurrentPrice);
    });
  });

  describe('getTotalValueLocked', () => {
    it('should return total value locked with time', async () => {
      const time = 123;
      mockCauldronService.getTotalValueLocked.mockResolvedValue(
        mockTotalValueLocked,
      );
      const result = await controller.getTotalValueLocked(time);
      console.log('Result for getTotalValueLocked:', result);
      expect(mockCauldronService.getTotalValueLocked).toHaveBeenCalledWith(
        time,
      );
      expect(result).toEqual(mockTotalValueLocked);
    });
  });

  describe('getTokenValueLocked', () => {
    it('should return token value locked with token and time', async () => {
      const token = tokenID;
      const time = 123;
      mockCauldronService.getTokenValueLocked.mockResolvedValue(
        mockTokenValueLocked,
      );
      const result = await controller.getTokenValueLocked(token, time);
      console.log('Result for getTokenValueLocked:', result);
      expect(mockCauldronService.getTokenValueLocked).toHaveBeenCalledWith(
        token,
        time,
      );
      expect(result).toEqual(mockTokenValueLocked);
    });
  });

  describe('listTokensByVolume', () => {
    it('should return a list of tokens by volume', async () => {
      mockCauldronService.listTokensByVolume.mockResolvedValue(mockTokenList);
      const result = await controller.listTokensByVolume();
      console.log('Result for listTokensByVolume:', result);
      expect(mockCauldronService.listTokensByVolume).toHaveBeenCalled();
      expect(result).toEqual(mockTokenList);
    });
  });

  describe('searchTokensByVolume', () => {
    it('should return search results for tokens by volume', async () => {
      const query: GetSearchByVolumeDto = { search_query: 'someQuery' };
      mockCauldronService.searchTokensByVolume.mockResolvedValue(
        mockSearchByVolume,
      );
      const result = await controller.searchTokensByVolume(query);
      console.log('Result for searchTokensByVolume:', result);
      expect(mockCauldronService.searchTokensByVolume).toHaveBeenCalledWith(
        query.search_query,
      );
      expect(result).toEqual(mockSearchByVolume);
    });
  });

  describe('getCandlesticks', () => {
    it('should return candlestick data for a token with parameters', async () => {
      const token = tokenID;
      const query: GetCandlesticksDto = {
        start: 123456,
        end: 789012,
        stepsize: 3600,
        token: tokenID,
      };
      mockCauldronService.getCandlesticks.mockResolvedValue(mockCandlesticks);
      const result = await controller.getCandlesticks(token, query);
      console.log('Result for getCandlesticks:', result);
      expect(mockCauldronService.getCandlesticks).toHaveBeenCalledWith(
        token,
        query.start,
        query.end,
        query.stepsize,
      );
      expect(result).toEqual(mockCandlesticks);
    });

    it('should return candlestick data for a token without optional parameters', async () => {
      const token = tokenID;
      const query: GetCandlesticksDto = {
        token: tokenID,
      };
      mockCauldronService.getCandlesticks.mockResolvedValue(mockCandlesticks);
      const result = await controller.getCandlesticks(token, query);
      console.log('Result for getCandlesticks without parameters:', result);
      expect(mockCauldronService.getCandlesticks).toHaveBeenCalledWith(
        token,
        undefined,
        undefined,
        undefined,
      );
      expect(result).toEqual(mockCandlesticks);
    });
  });
});
