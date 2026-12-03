import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  async signup(data: SignupDto) {
    const exists = await this.usersRepository.findOne({
      where: { email: data.email },
    });
    if (exists) {
      throw new BadRequestException('Email already exists');
    }

    const newUser = this.usersRepository.create(data);
    const savedUser = await this.usersRepository.save(newUser);

    return {
      message: 'Account created successfully',
      user: { id: savedUser.id, name: savedUser.name, email: savedUser.email },
    };
  }

  async login(data: LoginDto) {
    const user = await this.usersRepository.findOne({
      where: { email: data.email, password: data.password },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return {
      message: 'Login successful',
      token: `quirkbox-token-${user.id}`,
      user: { id: user.id, name: user.name, email: user.email },
    };
  }
}