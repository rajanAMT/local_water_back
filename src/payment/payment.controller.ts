import { Controller, Post, Get, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { ValidatePaymentDto } from './dto/validate-payment.dto';

@Controller('payments')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('token')
  generateToken() {
    return this.paymentService.generateToken();
  }

  @Get('checkout-options')
  getCheckoutOptions() {
    return this.paymentService.getCheckoutOptions();
  }

  @Post('create')
  createPayment(@Body() dto: CreatePaymentDto) {
    return this.paymentService.createPaymentToken();
  }

  @Post('validate')
  validatePayment(@Body() dto: ValidatePaymentDto) {
    return this.paymentService.validatePayment(dto);
  }
}
