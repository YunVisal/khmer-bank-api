import { Expose } from 'class-transformer';

export class BankDto {
  @Expose()
  id: number;

  @Expose()
  name: string;

  @Expose()
  abbr: string;

  @Expose()
  address: string;

  @Expose()
  telephone: string;

  @Expose()
  email: string;

  @Expose()
  website: string;

  @Expose()
  swiftCode: string;

  @Expose()
  isClosed: boolean;
}
