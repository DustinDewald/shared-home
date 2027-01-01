import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../api/users/user.entity.js';
import { UsersModule } from '../api/users/users.module.js';
import { AuthModule } from '../api/auth/auth.module.js';
import { TasksModule } from '../api/tasks/tasks.module.js';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'shared_home',
      password: 'shared_home_password',
      database: 'shared_home',
      entities: [User],
      synchronize: true,
      autoLoadEntities: true
    }),
    UsersModule,
    AuthModule,
    TasksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
