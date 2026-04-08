import { Controller, Get } from '@nestjs/common';
import { BankTypeService } from './bank-type.service';
import { Serialize } from 'src/interceptors/serialize.interceptor';
import { BankTypeDto } from './dto/bank-type.dto';

@Controller('bank-type')
@Serialize(BankTypeDto)
export class BankTypeController {
  constructor(private service: BankTypeService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
