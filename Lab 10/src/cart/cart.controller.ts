import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { AuthGuard } from '../common/guards/auth.guard';

@Controller('cart')
@UseGuards(AuthGuard)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get(':userId')
  getCart(@Param('userId', ParseIntPipe) userId: number) {
    return this.cartService.getUserCart(userId);
  }

  @Post('items')
  addItem(@Body() body: AddToCartDto) {
    return this.cartService.addItem(body);
  }

  @Delete('items/:cartId')
  removeItem(@Param('cartId', ParseIntPipe) cartId: number) {
    return this.cartService.removeItem(cartId);
  }
}