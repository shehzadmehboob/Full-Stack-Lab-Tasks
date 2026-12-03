import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { AuthGuard } from '../common/guards/auth.guard';

@Controller('orders')
@UseGuards(AuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  placeOrder(@Body() body: CreateOrderDto) {
    return this.ordersService.placeOrder(body);
  }

  @Get(':userId')
  getUserOrders(@Param('userId', ParseIntPipe) userId: number) {
    return this.ordersService.getUserOrders(userId);
  }
}