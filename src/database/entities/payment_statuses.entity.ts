import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('payment_statuses')
export class PaymentStatus extends EntityModel {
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
