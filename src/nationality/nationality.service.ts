import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';
import { CountryProbabilityDto, NationalityResponseDto } from './dto/nationality-response.dto';

interface NationalizeApiResponse {
  name: string;
  country: Array<{
    country_id: string;
    probability: number;
  }>;
}

@Injectable()
export class NationalityService {
  private readonly logger = new Logger(NationalityService.name);
  private readonly NATIONALIZE_API_URL = 'https://api.nationalize.io';

  constructor(private prisma: PrismaService) {}

  async predictNationality(name: string): Promise<NationalityResponseDto> {
    // Check if we have cached data
    const cachedName = await this.prisma.name.findUnique({
      where: { name },
      include: {
        countries: true,
        insight: true,
      },
    });

    if (cachedName) {
      this.logger.log(`Returning cached prediction for name: ${name}`);
      return {
        name: cachedName.name,
        countries: cachedName.countries.map((c) => ({
          countryCode: c.countryCode,
          probability: c.probability,
        })),
        insight: cachedName.insight?.aiExplanation,
      };
    }

    // Fetch from API
    try {
      this.logger.log(`Fetching prediction from API for name: ${name}`);
      const response = await axios.get<NationalizeApiResponse>(
        `${this.NATIONALIZE_API_URL}?name=${encodeURIComponent(name)}`,
      );

      const countries = response.data.country || [];

      // Store in database
      const savedName = await this.prisma.name.create({
        data: {
          name: response.data.name,
          countries: {
            create: countries.map((c) => ({
              countryCode: c.country_id,
              probability: c.probability,
            })),
          },
        },
        include: {
          countries: true,
        },
      });

      return {
        name: savedName.name,
        countries: savedName.countries.map((c) => ({
          countryCode: c.countryCode,
          probability: c.probability,
        })),
      };
    } catch (error) {
      this.logger.error(`Error fetching nationality prediction: ${error.message}`, error.stack);
      throw new Error('Failed to predict nationality. Please try again later.');
    }
  }

  async getCountryName(countryCode: string): Promise<string> {
    // Simple mapping - in production, use a proper country code library
    const countryNames: Record<string, string> = {
      US: 'United States',
      GB: 'United Kingdom',
      CA: 'Canada',
      AU: 'Australia',
      DE: 'Germany',
      FR: 'France',
      IT: 'Italy',
      ES: 'Spain',
      NL: 'Netherlands',
      BE: 'Belgium',
      SE: 'Sweden',
      NO: 'Norway',
      DK: 'Denmark',
      FI: 'Finland',
      PL: 'Poland',
      PT: 'Portugal',
      GR: 'Greece',
      IE: 'Ireland',
      NZ: 'New Zealand',
      JP: 'Japan',
      CN: 'China',
      IN: 'India',
      BR: 'Brazil',
      MX: 'Mexico',
      AR: 'Argentina',
      CL: 'Chile',
      CO: 'Colombia',
      PE: 'Peru',
      ZA: 'South Africa',
      EG: 'Egypt',
      NG: 'Nigeria',
      KE: 'Kenya',
      TR: 'Turkey',
      SA: 'Saudi Arabia',
      AE: 'United Arab Emirates',
      IL: 'Israel',
      RU: 'Russia',
      UA: 'Ukraine',
      KR: 'South Korea',
      TH: 'Thailand',
      VN: 'Vietnam',
      PH: 'Philippines',
      ID: 'Indonesia',
      MY: 'Malaysia',
      SG: 'Singapore',
    };

    return countryNames[countryCode] || countryCode;
  }
}

