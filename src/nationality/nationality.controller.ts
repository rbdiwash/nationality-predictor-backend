import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { NationalityService } from './nationality.service';
import { AiService } from '../ai/ai.service';
import { PredictNationalityDto } from './dto/predict-nationality.dto';
import { NationalityResponseDto } from './dto/nationality-response.dto';

@Controller('nationality')
export class NationalityController {
  private readonly logger = new Logger(NationalityController.name);

  constructor(
    private readonly nationalityService: NationalityService,
    private readonly aiService: AiService,
  ) {}

  @Post('predict')
  async predict(@Body() dto: PredictNationalityDto): Promise<NationalityResponseDto> {
    try {
      const result = await this.nationalityService.predictNationality(dto.name);

      // Enhance with country names
      const countriesWithNames = await Promise.all(
        result.countries.map(async (country) => ({
          ...country,
          countryName: await this.nationalityService.getCountryName(country.countryCode),
        })),
      );

      return {
        ...result,
        countries: countriesWithNames,
      };
    } catch (error) {
      this.logger.error(`Error in predict endpoint: ${error.message}`, error.stack);
      throw new HttpException(
        error.message || 'Failed to predict nationality',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post('predict-with-insight')
  async predictWithInsight(@Body() dto: PredictNationalityDto): Promise<NationalityResponseDto> {
    try {
      const result = await this.nationalityService.predictNationality(dto.name);

      // Enhance with country names
      const countriesWithNames = await Promise.all(
        result.countries.map(async (country) => ({
          ...country,
          countryName: await this.nationalityService.getCountryName(country.countryCode),
        })),
      );

      // Generate AI insight if not already present
      let insight = result.insight;
      if (!insight) {
        insight = await this.aiService.generateInsight(dto.name, result.countries);
      }

      return {
        ...result,
        countries: countriesWithNames,
        insight,
      };
    } catch (error) {
      this.logger.error(`Error in predictWithInsight endpoint: ${error.message}`, error.stack);
      throw new HttpException(
        error.message || 'Failed to predict nationality with insight',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('history/:name')
  async getHistory(@Param('name') name: string): Promise<NationalityResponseDto> {
    try {
      const result = await this.nationalityService.predictNationality(name);

      const countriesWithNames = await Promise.all(
        result.countries.map(async (country) => ({
          ...country,
          countryName: await this.nationalityService.getCountryName(country.countryCode),
        })),
      );

      return {
        ...result,
        countries: countriesWithNames,
      };
    } catch (error) {
      this.logger.error(`Error in getHistory endpoint: ${error.message}`, error.stack);
      throw new HttpException(
        error.message || 'Failed to retrieve history',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

