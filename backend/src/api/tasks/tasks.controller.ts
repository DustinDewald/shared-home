import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { TasksService } from "./tasks.service.js";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard.js";
import type { AuthenticatedRequest } from '../auth/guards/jwt-auth.guard.js';
import { CreateTaskDto } from "./dto/tasks.dto.js";

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  createTask(@Body() dto: CreateTaskDto, @Req() req: AuthenticatedRequest) {
    return this.tasksService.createTask(dto.title, req.user.id);
  }

  @Get()
  findUserTasks(@Req() req: AuthenticatedRequest) {
    return this.tasksService.findAllForUser(req.user.id);
  }
}