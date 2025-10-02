import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('invoice_statuses')
export class InvoiceStatus extends EntityModel {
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
