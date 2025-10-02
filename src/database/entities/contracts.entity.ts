import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { ContractStatus } from './contract_statuses.entity';

@Entity('contracts')
export class Contract extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
  })
  contract_number: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: true,
  })
  signed_copy_url: string;

  @Column({
    type: 'date',
  })
  start_date: Date;

  @Column({
    type: 'date',
  })
  end_date: Date;

  @Column({
    type: 'boolean',
    default: false,
  })
  auto_renew: boolean;

  @Column({
    type: 'bigint',
    default: 1,
  })
  contract_status_id: number;

  @ManyToOne(() => ContractStatus)
  @JoinColumn({ name: 'contract_status_id' })
  contract_status: ContractStatus;
}
