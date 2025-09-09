// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { UserModule } from './user/user.module';

// @Module({
//   imports: [UserModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { BranchController } from './branch/branch.controller';
import { BranchService } from './branch/branch.service';
import { BranchModule } from './branch/branch.module';

@Module({
  imports: [PrismaModule, UserModule, BranchModule],
  controllers: [BranchController],
  providers: [BranchService],
})
export class AppModule {}
