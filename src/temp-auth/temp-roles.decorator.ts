import { SetMetadata } from '@nestjs/common';
import { Role } from '../db/index.js';

export const TempRoles = (...roles: Role[]) => SetMetadata('temp_roles', roles);