import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateAuditLogDto {
  @IsNotEmpty()
  @IsNumber()
  userId!: number;

  @IsNotEmpty()
  @IsString()
  action!: string;
}