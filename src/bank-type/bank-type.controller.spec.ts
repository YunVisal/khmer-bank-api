import { Test, TestingModule } from '@nestjs/testing';
import { BankTypeController } from './bank-type.controller';

describe('BankTypeController', () => {
  let controller: BankTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BankTypeController],
    }).compile();

    controller = module.get<BankTypeController>(BankTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
