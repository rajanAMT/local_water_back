import { IsString, IsArray, IsObject } from 'class-validator';

export class CreatePaymentDto {
  @IsString()
  countryCode: string;

  @IsString()
  preferredCheckoutProcess: string;

  @IsString()
  region: string;

  @IsString()
  carrierCode: string;

  @IsArray()
  payments: any[];

  @IsObject()
  payer: any;
}
