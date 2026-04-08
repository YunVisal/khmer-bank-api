import { Bank } from '../bank/bank.entity';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class BankType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  isDeleted: boolean;

  @OneToMany(() => Bank, (obj) => obj.bankType)
  banks: Bank[];
}
