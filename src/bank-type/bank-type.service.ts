import { Injectable } from '@nestjs/common';
import { BankType } from './bank-type.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class BankTypeService {
  constructor(@InjectRepository(BankType) private repo: Repository<BankType>) {}

  async findAll(): Promise<BankType[]> {
    return this.repo.find();
  }
}
