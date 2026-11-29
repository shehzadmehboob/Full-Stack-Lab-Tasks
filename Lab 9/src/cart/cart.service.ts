import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';

export interface CartItem {
  id: number;
  user_id: number;
  product_id: number;
  quantity: number;
}

@Injectable()
export class CartService {
  private cartItems: CartItem[] = [];
  private nextId = 1;

  constructor(private readonly productsService: ProductsService) {}

  getUserCart(userId: number) {
    const userItems = this.cartItems.filter((item) => item.user_id === userId);

    const detailedItems = userItems.map((item) => {
      const product = this.productsService.findOne(item.product_id);
      return {
        cart_id: item.id,
        product_id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        quantity: item.quantity,
        subtotal: Number((product.price * item.quantity).toFixed(2)),
      };
    });

    const total = Number(
      detailedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2),
    );

    return { items: detailedItems, total };
  }

  addItem(data: { user_id: number; product_id: number; quantity: number }) {
    // Verify product exists
    this.productsService.findOne(data.product_id);

    const existing = this.cartItems.find(
      (item) =>
        item.user_id === data.user_id && item.product_id === data.product_id,
    );

    if (existing) {
      existing.quantity += data.quantity || 1;
      return { message: 'Cart quantity updated', item: existing };
    }

    const newItem: CartItem = {
      id: this.nextId++,
      user_id: data.user_id,
      product_id: data.product_id,
      quantity: data.quantity || 1,
    };
    this.cartItems.push(newItem);

    return { message: 'Item added to cart', item: newItem };
  }

  removeItem(cartId: number) {
    this.cartItems = this.cartItems.filter((item) => item.id !== cartId);
    return { message: 'Item removed from cart' };
  }

  clearUserCart(userId: number) {
    this.cartItems = this.cartItems.filter((item) => item.user_id !== userId);
  }
}