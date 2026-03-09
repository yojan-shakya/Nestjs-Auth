import { IsEmail, MinLength } from 'class-validator';

export class SignUpDto {
  @IsEmail()
  // todo @IsNotEmpty() - see what the diff is with and without
  email: string;

  // todo: character requirements
  @MinLength(8)
  password: string;
}
