import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginDto {
  @IsEmail({}, { message: 'Bitte gib eine gültige E-Mail-Adresse ein.' })
  email: string;

  @IsString()
  @IsNotEmpty({ message: 'Bitte gib dein Passwort ein.'})
  password: string;
}