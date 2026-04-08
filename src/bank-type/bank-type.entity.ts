import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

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
}
