import { IsInt, Min } from 'class-validator';

export class AddToCartDto {
  @IsInt()
  @Min(1)
  user_id: number;

  @IsInt()
  @Min(1)
  product_id: number;

  @IsInt()
  @Min(1, { message: 'Quantity must be at least 1' })
  quantity: number;
}