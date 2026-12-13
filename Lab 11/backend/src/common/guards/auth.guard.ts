import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer quirkbox-token-')) {
      throw new UnauthorizedException(
        'Missing or invalid token. Please log in first.',
      );
    }

    // Extract user ID from token and attach to request
    const userId = Number(authHeader.replace('Bearer quirkbox-token-', ''));
    request.user = { id: userId };
    return true;
  }
}