import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('currencies')
export class Currency extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 3,
    unique: true,
  })
  code: string;

  @Column({
    type: 'varchar',
    length: 50,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 10,
    nullable: true,
  })
  symbol: string;

  @Column({
    type: 'boolean',
    default: true,
  })
  is_active: boolean;
}
