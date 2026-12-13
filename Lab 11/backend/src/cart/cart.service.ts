import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CartItem } from './entities/cart-item.entity';
import { ProductsService } from '../products/products.service';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(CartItem)
    private readonly cartRepository: Repository<CartItem>,
    private readonly productsService: ProductsService,
  ) {}

  async getUserCart(userId: number) {
    const userItems = await this.cartRepository
      .createQueryBuilder('cart')
      .leftJoinAndSelect('cart.product', 'product')
      .where('cart.user_id = :userId', { userId })
      .orderBy('cart.id', 'ASC')
      .getMany();

    const detailedItems = userItems.map((item) => {
      const price = Number(item.product.price);
      return {
        cart_id: item.id,
        product_id: item.product.id,
        name: item.product.name,
        price,
        image_url: item.product.image_url,
        quantity: item.quantity,
        subtotal: Number((price * item.quantity).toFixed(2)),
      };
    });

    const total = Number(
      detailedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2),
    );

    return { items: detailedItems, total };
  }

  async addItem(data: AddToCartDto) {
    await this.productsService.findOne(data.product_id);

    const existing = await this.cartRepository.findOne({
      where: { user_id: data.user_id, product_id: data.product_id },
    });

    if (existing) {
      existing.quantity += data.quantity || 1;
      const updated = await this.cartRepository.save(existing);
      return { message: 'Cart quantity updated', item: updated };
    }

    const newItem = this.cartRepository.create({
      user_id: data.user_id,
      product_id: data.product_id,
      quantity: data.quantity || 1,
    });
    const saved = await this.cartRepository.save(newItem);

    return { message: 'Item added to cart', item: saved };
  }

  async removeItem(cartId: number) {
    await this.cartRepository.delete(cartId);
    return { message: 'Item removed from cart' };
  }

  async clearUserCart(userId: number) {
    await this.cartRepository.delete({ user_id: userId });
  }
}