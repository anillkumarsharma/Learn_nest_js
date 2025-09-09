import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBranchDto } from './dto/create-branch.dto';

@Injectable()
export class BranchService {
  constructor(private prisma: PrismaService) {}

  async createBranch(dto: CreateBranchDto) {
    return this.prisma.branch.create({
      data: {
        name: dto.name,
        location: dto.location,
      },
    });
  }

  async getBranches() {
    return this.prisma.branch.findMany();
  }
}
