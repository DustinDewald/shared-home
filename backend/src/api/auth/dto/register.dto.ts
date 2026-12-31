import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(3, { message: 'Der Benutzername muss mindestens 3 Zeichen lang sein.' })
  @MaxLength(20, { message: 'Der Benutzername darf maximal 20 Zeichen lang sein.'})
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'Der Benutzername darf nur Buchstaben, Zahlen und Unterstriche enthalten.'})
  username: string;

  @IsEmail({}, {message: 'Bitte gib eine gültige Email-Adresse ein.'})
  email: string;

  @IsString()
  @MinLength(8, { message: 'Das Passwort muss mindestens 8 Zeichen lang sein.' })
  @MaxLength(64, { message: 'Das Passwort darf maximal 64 Zeichen lang sein.'})
  password: string;
}