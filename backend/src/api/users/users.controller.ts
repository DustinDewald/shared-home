import { Controller, Get, Param, NotFoundException } from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./user.entity";

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  @Get(':id')
  async findOne(@Param('id') id: string): Promise<User | null> {
    const user = this.usersService.findById(id);

    if (!user) {
      throw new NotFoundException('User not found!');
    }

    return user;
  }
}