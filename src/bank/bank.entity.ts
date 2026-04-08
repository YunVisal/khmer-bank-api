import { BankType } from '../bank-type/bank-type.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Bank {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  abbr: string;

  @Column()
  address: string;

  @Column()
  telephone: string;

  @Column()
  email: string;

  @Column()
  website: string;

  @Column()
  swiftCode: string;

  @Column({ nullable: true })
  isClosed: boolean;

  @Column({ nullable: true })
  isDeleted: boolean;

  @ManyToOne(() => BankType, (obj) => obj.banks)
  bankType: BankType;
}
