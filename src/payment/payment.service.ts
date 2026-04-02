import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios, { AxiosRequestConfig } from 'axios';

@Injectable()
export class PaymentService {
  private readonly tokenUrl = process.env.VERTEIL_TOKEN_URL;
  private readonly baseUrl = process.env.VERTEIL_BASE_URL;

  private readonly officeId = process.env.VERTEIL_OFFICE_ID;

  private readonly basicAuth = process.env.VERTEIL_BASIC_AUTH;

  async generateToken(): Promise<string> {
    try {
      const response = await axios.post(
        `${this.tokenUrl}?grant_type=client_credentials&scope=api`,
        {},
        {
          headers: {
            Authorization: `Basic ${this.basicAuth}`,
          },
        },
      );

      return response.data.access_token;
    } catch (error) {
      console.error(error.response?.data || error.message);
      throw new HttpException(
        'Failed to generate token',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getCheckoutOptions() {
    try {
      const token = await this.generateToken();

      const config: AxiosRequestConfig = {
        method: 'POST',
        url: this.baseUrl,
        headers: {
          Authorization: `Bearer ${token}`,
          service: 'FetchCheckoutOptions',
          officeid: this.officeId,
          'Content-Type': 'application/json',
        },
        data: {
          region: 'OC-IN',
        },
      };

      const response = await axios(config);

      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to fetch checkout options',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async createPaymentToken() {
    try {
      const token = await this.generateToken();

      const body = {
        countryCode: 'IN',
        preferredCheckoutProcess: 'RAZORPAY',
        region: 'OC-IN',
        carrierCode: 'SQ',
        payments: [
          {
            amount: {
              currencyCode: 'INR',
              units: '300',
              nanos: '0',
            },
            description: 'Order Payment',
          },
        ],
        payer: {
          title: '',
          given_name: 'AMT HOUSE',
          surname: 'CLINTON',
          contact: {
            phone_contact: '91-9876543210',
            email_contact: 'rajanAMTj@verteil.com',
          },
          address: {
            street1: 'Kasturi Nagar',
            city: 'Banglore',
            state: 'Karnataka',
            postal_code: '5600162',
            country_code: 'IN',
          },
        },
      };

      const config: AxiosRequestConfig = {
        method: 'POST',
        url: this.baseUrl,
        headers: {
          Authorization: `Bearer ${token}`,
          service: 'CreatePaymentToken',
          officeid: this.officeId,
          'Content-Type': 'application/json',
        },
        data: body,
      };

      const response = await axios(config);

      return response.data;
    } catch (error) {
      throw new HttpException(
        'Failed to create payment token',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async validatePayment(paymentData: {
    paymentId: string;
    paymentTokenId: string;
    paymentSignature: string;
  }) {
    try {
      const token = await this.generateToken();

      const body = {
        countryCode: 'IN',
        paymentId: paymentData.paymentId,
        paymentTokenId: paymentData.paymentTokenId,
        paymentSignature: paymentData.paymentSignature,
        region: 'OC-IN',
        checkoutProcess: 'RAZORPAY',
        type: 'ORDER',
      };

      const config: AxiosRequestConfig = {
        method: 'POST',
        url: this.baseUrl,
        headers: {
          Authorization: `Bearer ${token}`,
          service: 'ValidatePayment',
          officeid: this.officeId,
          'Content-Type': 'application/json',
        },
        data: body,
      };

      const response = await axios(config);

      return response.data;
    } catch (error) {
      throw new HttpException(
        'Payment validation failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
