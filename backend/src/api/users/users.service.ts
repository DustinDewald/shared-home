import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {

  /**
   * Initializes the UsersService with the TypeORM repository for the User entity.
   *
   * @param userRepository - Injected repository used to perform database operations on users.
   */
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(userData: {
    username: string,
    email: string,
    passwordHash: string
  }): Promise<User> {
    const newUser = this.userRepository.create(userData);
    return this.userRepository.save(newUser);
  }

  async findByEmailOrUsername(email: string, username: string): Promise<User | null>{
    return this.userRepository.findOne({
      where: [{ email }, { username }],
    });
  }

  /**
   * Finds a user by email and explicitly includes the `passwordHash` column,
   * which is hidden by default (`select: false`) on the User entity.
   * Intended strictly for credential verification during login.
   *
   * @param email - The normalized email address of the user to look up.
   * @returns The matching User entity including `passwordHash`, or `null` if not found.
   */
  async findEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email })
      .getOne();
  }

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({where: { id } });
  }
}
