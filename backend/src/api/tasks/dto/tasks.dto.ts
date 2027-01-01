import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'Bitte gib einen Titel ein.'})
  @MaxLength(100)
  title: string;
}