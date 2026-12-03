import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean {
    const request = context.switchToHttp().getRequest();

    const role = request.user?.role;

    if (
      role === 'ADMIN' ||
      role === 'LIBRARIAN'
    ) {
      return true;
    }

    throw new ForbiddenException('Access denied');
  }
}