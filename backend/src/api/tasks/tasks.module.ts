import { Module } from "@nestjs/common";
import { TasksService } from "./tasks.service.js";
import { TasksController } from "./tasks.controller.js";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Task } from "./task.entity.js";
import { AuthModule } from "../auth/auth.module.js";

@Module({
  imports: [
    TypeOrmModule.forFeature([Task]),
    AuthModule,
  ],
  providers: [TasksService],
  controllers: [TasksController],
  exports: [],
})

export class TasksModule {}