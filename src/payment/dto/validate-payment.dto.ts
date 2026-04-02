import { IsString } from 'class-validator';

export class ValidatePaymentDto {
  @IsString()
  paymentId: string;

  @IsString()
  paymentTokenId: string;

  @IsString()
  paymentSignature: string;
}
