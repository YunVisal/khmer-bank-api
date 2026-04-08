import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Bank } from './bank.entity';
import { Repository } from 'typeorm';

@Injectable()
export class BankService {
  constructor(@InjectRepository(Bank) private repo: Repository<Bank>) {}

  async findAll(): Promise<Bank[]> {
    return this.repo.find();
  }
}
