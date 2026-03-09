import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './user/user.module';
import { IamModule } from './iam/iam.module';
import dataSource from './db/data-source';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    // todo strict typing env
    ConfigModule.forRoot(),
    UserModule,
    IamModule,
    TypeOrmModule.forRoot({ ...dataSource.options, autoLoadEntities: true }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
