import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('contract_statuses')
export class ContractStatus extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
  })
  name: string;

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;
}
