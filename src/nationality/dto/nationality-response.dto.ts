export class CountryProbabilityDto {
  countryCode: string;
  probability: number;
  countryName?: string;
}

export class NationalityResponseDto {
  name: string;
  countries: CountryProbabilityDto[];
  insight?: string;
}

