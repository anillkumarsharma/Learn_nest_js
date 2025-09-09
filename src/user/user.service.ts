import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '../../generated/prisma';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // Create
  async create(data: { name: string; email: string ;branchId:number}): Promise<User> {
    try{
      return await this.prisma.user.create({ data });
    }catch(error){  
         if (error.code === 'P2002') {
         throw new ConflictException('Email already exists');
      }
      throw error;
    }
   
  }

  // Read All
  // ...existing code...
  async findAll(): Promise<
    Array<{
      id: number;
      name: string;
      email: string;
      branch: { id: number; name: string } | null;
    }>
  > {
    return this.prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        branch: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }
// ...existing code...

  // Read One
  async findOne(id: number): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // Update
  async update(id: number, data: { name?: string; email?: string }): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  }

  // Delete
  async remove(id: number): Promise<User> {
    return this.prisma.user.delete({ where: { id } });
  }
}
