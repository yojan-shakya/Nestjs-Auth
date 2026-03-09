import { SetMetadata } from '@nestjs/common';
import { AUTH_TYPE } from '../enum/auth-type.enum';

export const AUTH_TYPE_KEY = 'authType';

export const Auth = (...args: AUTH_TYPE[]) => SetMetadata(AUTH_TYPE_KEY, args);
