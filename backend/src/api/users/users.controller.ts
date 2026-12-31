import { Controller, Get, Param, ParseIntPipe, Post, Body, NotFoundException } from "@nestjs/common";
import { UsersService } from "./users.service";
import { User } from "./user.entity";

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  @Get(':id')
  async findOne(@Param('id') id: string) {
    const user = this.usersService.findById(id);

    if (!user) {
      throw new NotFoundException('User not found!');
    }

    return user;
  }
}