import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

// No role field, no key: registration is open and the role is fixed in the controller.
export class DonorRegisterDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  name: string;

  @IsEmail()
  email: string;

  @Matches(/^(\+8801|01)[3-9]\d{8}$/, { message: 'phone must be a Bangladeshi mobile number' })
  phone: string;

  @IsString() @MinLength(8, { message: 'password must be at least 8 characters' })
  password: string;
}
