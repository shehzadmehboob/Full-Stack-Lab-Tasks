import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get(':userId')
  getCart(@Param('userId') userId: string) {
    return this.cartService.getUserCart(Number(userId));
  }

  @Post('items')
  addItem(
    @Body() body: { user_id: number; product_id: number; quantity: number },
  ) {
    return this.cartService.addItem(body);
  }

  @Delete('items/:cartId')
  removeItem(@Param('cartId') cartId: string) {
    return this.cartService.removeItem(Number(cartId));
  }
}