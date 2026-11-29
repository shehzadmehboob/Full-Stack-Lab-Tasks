import { Injectable, NotFoundException } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
  image_url: string;
  hover_story: string;
  tag: string;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Space shuttle brick set',
      price: 49.99,
      image_url: './img/space_shuttle.png',
      hover_story: 'Ten thousand bricks, one very patient Saturday.',
      tag: 'Builder',
    },
    {
      id: 2,
      name: 'Banana minion figure',
      price: 14.99,
      image_url: './img/banana_minion.avif',
      hover_story: 'Guards your desk and judges your snacks.',
      tag: 'Prankster',
    },
    {
      id: 3,
      name: 'Speed puzzle cube',
      price: 11.0,
      image_url: './img/speed_cube.webp',
      hover_story: 'Solved in a minute by someone. Not you. Yet.',
      tag: 'Thinker',
    },
    {
      id: 4,
      name: 'Pocket star projector',
      price: 22.0,
      image_url: './img/pocket_projector.webp',
      hover_story: 'Turns the ceiling into a road trip at midnight.',
      tag: 'Explorer',
    },
    {
      id: 5,
      name: 'Mystery mini figure pack',
      price: 9.99,
      image_url: './img/mystery minifigure.webp',
      hover_story: "You never know who's inside until it's too late.",
      tag: 'Collector',
    },
    {
      id: 6,
      name: 'Desk robot buddy',
      price: 34.0,
      image_url: './img/desk robot.jpg',
      hover_story: 'Silent coworker. Great listener. Never steals lunch.',
      tag: 'Builder',
    },
    {
      id: 7,
      name: 'Mini compass and map kit',
      price: 18.25,
      image_url: './img/compass map.avif',
      hover_story: 'For people who still trust north over a signal bar.',
      tag: 'Explorer',
    },
    {
      id: 8,
      name: 'Glow-in-dark dino',
      price: 13.5,
      image_url: './img/glowing dino.webp',
      hover_story: 'Small roar, big surprise when the lights go out.',
      tag: 'Prankster',
    },
    {
      id: 9,
      name: 'Vintage tin toy car',
      price: 19.0,
      image_url: './img/vintage car toy.webp',
      hover_story: 'Looks like it raced through 1962 and won.',
      tag: 'Collector',
    },
  ];

  findAll(tag?: string): Product[] {
    if (tag) {
      return this.products.filter(
        (p) => p.tag.toLowerCase() === tag.toLowerCase(),
      );
    }
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }
}