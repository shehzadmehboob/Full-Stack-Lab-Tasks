import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  placeOrder(
    @Body()
    body: {
      user_id: number;
      full_name: string;
      street_address: string;
      city: string;
      payment_method: string;
    },
  ) {
    return this.ordersService.placeOrder(body);
  }

  @Get(':userId')
  getUserOrders(@Param('userId') userId: string) {
    return this.ordersService.getUserOrders(Number(userId));
  }
}