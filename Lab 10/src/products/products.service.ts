import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productsRepository.count();
    if (count === 0) {
      await this.productsRepository.save([
        {
          name: 'Space shuttle brick set',
          price: 49.99,
          image_url: './img/space_shuttle.png',
          hover_story: 'Ten thousand bricks, one very patient Saturday.',
          tag: 'Builder',
        },
        {
          name: 'Banana minion figure',
          price: 14.99,
          image_url: './img/banana_minion.avif',
          hover_story: 'Guards your desk and judges your snacks.',
          tag: 'Prankster',
        },
        {
          name: 'Speed puzzle cube',
          price: 11.0,
          image_url: './img/speed_cube.webp',
          hover_story: 'Solved in a minute by someone. Not you. Yet.',
          tag: 'Thinker',
        },
        {
          name: 'Pocket star projector',
          price: 22.0,
          image_url: './img/pocket_projector.webp',
          hover_story: 'Turns the ceiling into a road trip at midnight.',
          tag: 'Explorer',
        },
        {
          name: 'Mystery mini figure pack',
          price: 9.99,
          image_url: './img/mystery minifigure.webp',
          hover_story: "You never know who's inside until it's too late.",
          tag: 'Collector',
        },
        {
          name: 'Desk robot buddy',
          price: 34.0,
          image_url: './img/desk robot.jpg',
          hover_story: 'Silent coworker. Great listener. Never steals lunch.',
          tag: 'Builder',
        },
        {
          name: 'Mini compass and map kit',
          price: 18.25,
          image_url: './img/compass map.avif',
          hover_story: 'For people who still trust north over a signal bar.',
          tag: 'Explorer',
        },
        {
          name: 'Glow-in-dark dino',
          price: 13.5,
          image_url: './img/glowing dino.webp',
          hover_story: 'Small roar, big surprise when the lights go out.',
          tag: 'Prankster',
        },
        {
          name: 'Vintage tin toy car',
          price: 19.0,
          image_url: './img/vintage car toy.webp',
          hover_story: 'Looks like it raced through 1962 and won.',
          tag: 'Collector',
        },
      ]);
    }
  }

  async findAll(tag?: string): Promise<Product[]> {
    if (tag) {
      return this.productsRepository.find({
        where: { tag: ILike(tag) },
        order: { id: 'ASC' },
      });
    }
    return this.productsRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }
}