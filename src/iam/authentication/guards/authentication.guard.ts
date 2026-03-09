import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { firstValueFrom, isObservable } from 'rxjs';
import { AccessTokenGuard } from './access-token.guard';
import { AUTH_TYPE } from '../enum/auth-type.enum';
import { Reflector } from '@nestjs/core';
import { AUTH_TYPE_KEY } from '../decorators/auth.decorator';

@Injectable()
export class AuthenticationGuard implements CanActivate {
  private authTypeGuards: Record<AUTH_TYPE, CanActivate | CanActivate[]>;
  private static readonly defaultAuthType = AUTH_TYPE.BEARER;

  constructor(
    private accessTokenGuard: AccessTokenGuard,
    private reflector: Reflector,
  ) {
    this.authTypeGuards = {
      [AUTH_TYPE.BEARER]: this.accessTokenGuard,
      [AUTH_TYPE.NONE]: { canActivate: () => true },
    };
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const authTypes = this.reflector.getAllAndOverride<AUTH_TYPE[]>(
      AUTH_TYPE_KEY,
      [context.getHandler(), context.getClass()],
    ) ?? [AuthenticationGuard.defaultAuthType];

    const guards = authTypes
      .map((authType) => this.authTypeGuards[authType])
      .flat();
    let error = new UnauthorizedException();

    try {
      const canActivate = await Promise.all(
        guards.map((guard) => {
          const result = guard.canActivate(context);
          if (isObservable(result)) return firstValueFrom(result);
          return result;
        }),
      );
      if (canActivate) return true;
    } catch (err) {
      error = err;
    }

    throw error;
  }
}
