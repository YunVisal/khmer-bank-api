import { Controller, Get } from '@nestjs/common';
import { BankService } from './bank.service';
import { Serialize } from 'src/interceptors/serialize.interceptor';
import { BankDto } from './dto/bank-dto';

@Controller('bank')
@Serialize(BankDto)
export class BankController {
  constructor(private service: BankService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
