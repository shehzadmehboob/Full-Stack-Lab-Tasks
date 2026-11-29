import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import { SignupDto } from './dto/signup.dto';
import { LoginDto } from './dto/login.dto';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  signup(data: SignupDto) {
    const exists = this.users.find((u) => u.email === data.email);
    if (exists) {
      throw new BadRequestException('Email already exists');
    }

    const newUser: User = {
      id: this.nextId++,
      name: data.name,
      email: data.email,
      password: data.password,
    };
    this.users.push(newUser);

    return {
      message: 'Account created successfully',
      user: { id: newUser.id, name: newUser.name, email: newUser.email },
    };
  }

  login(data: LoginDto) {
    const user = this.users.find(
      (u) => u.email === data.email && u.password === data.password,
    );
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