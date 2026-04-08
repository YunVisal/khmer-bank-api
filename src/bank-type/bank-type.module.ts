import { Module } from '@nestjs/common';
import { BankTypeService } from './bank-type.service';
import { BankTypeController } from './bank-type.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BankType } from './bank-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BankType])],
  providers: [BankTypeService],
  controllers: [BankTypeController],
})
export class BankTypeModule {}
