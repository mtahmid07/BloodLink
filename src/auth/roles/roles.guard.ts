import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getClass(),
      context.getHandler(),
    ]);
    if (!requiredRoles) return true; // no @Roles = any logged-in user

    const user = context.switchToHttp().getRequest().user;
    return !!user && requiredRoles.includes(user.role); // false becomes a 403
  }
}