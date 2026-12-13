import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepository: Repository<Order>,
    private readonly cartService: CartService,
  ) {}

  async placeOrder(data: CreateOrderDto) {
    const cart = await this.cartService.getUserCart(data.user_id);

    if (cart.items.length === 0) {
      throw new BadRequestException('Cannot place order with an empty cart');
    }

    const newOrder = this.ordersRepository.create({
      user_id: data.user_id,
      full_name: data.full_name,
      street_address: data.street_address,
      city: data.city,
      payment_method: data.payment_method,
      items: cart.items,
      total_amount: cart.total,
    });

    const savedOrder = await this.ordersRepository.save(newOrder);
    await this.cartService.clearUserCart(data.user_id);

    return {
      message: 'Order placed successfully',
      order: savedOrder,
    };
  }

  async getUserOrders(userId: number): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { user_id: userId },
      order: { created_at: 'DESC' },
    });
  }
}