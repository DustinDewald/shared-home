import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../users/user.entity";

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  userId: string;
  
  @ManyToOne(() => User, (user) => user.tasks, { onDelete: 'CASCADE'})
  @JoinColumn({ name: 'userId'})
  user: User;
}