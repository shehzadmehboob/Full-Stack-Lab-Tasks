import { IsIn, IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateOrderDto {
  @IsInt()
  @Min(1)
  user_id: number;

  @IsString()
  @IsNotEmpty()
  full_name: string;

  @IsString()
  @IsNotEmpty()
  street_address: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsIn(['Cash on delivery', 'Card', 'UPI'], {
    message: 'Payment method must be Cash on delivery, Card, or UPI',
  })
  payment_method: string;
}