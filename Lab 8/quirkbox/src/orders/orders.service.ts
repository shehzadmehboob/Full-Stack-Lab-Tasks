import { Injectable, BadRequestException } from '@nestjs/common';
import { CartService } from '../cart/cart.service';

export interface Order {
  id: number;
  user_id: number;
  full_name: string;
  street_address: string;
  city: string;
  payment_method: string;
  items: any[];
  total_amount: number;
  created_at: Date;
}

@Injectable()
export class OrdersService {
  private orders: Order[] = [];
  private nextId = 1;

  constructor(private readonly cartService: CartService) {}

  placeOrder(data: {
    user_id: number;
    full_name: string;
    street_address: string;
    city: string;
    payment_method: string;
  }) {
    const cart = this.cartService.getUserCart(data.user_id);

    if (cart.items.length === 0) {
      throw new BadRequestException('Cannot place order with an empty cart');
    }

    const newOrder: Order = {
      id: this.nextId++,
      user_id: data.user_id,
      full_name: data.full_name,
      street_address: data.street_address,
      city: data.city,
      payment_method: data.payment_method,
      items: cart.items,
      total_amount: cart.total,
      created_at: new Date(),
    };

    this.orders.push(newOrder);
    this.cartService.clearUserCart(data.user_id);

    return {
      message: 'Order placed successfully',
      order: newOrder,
    };
  }

  getUserOrders(userId: number): Order[] {
    return this.orders.filter((order) => order.user_id === userId);
  }
}