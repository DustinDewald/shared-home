import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Task } from "./task.entity";
import { Repository } from "typeorm";

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  async createTask(title: string, userId: string): Promise<Task> {
    const newTask = this.taskRepository.create({ title, userId});
    return this.taskRepository.save(newTask);
  }

  async findAllForUser(userId: string): Promise<Task[]> {
    return this.taskRepository.find({ where: {userId } });
  }
}