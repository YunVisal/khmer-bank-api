import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BankModule } from './bank/bank.module';
import { BankTypeModule } from './bank-type/bank-type.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppDatabaseConfig } from './database/database.config';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV}`,
    }),
    TypeOrmModule.forRoot(AppDatabaseConfig),
    BankModule,
    BankTypeModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
