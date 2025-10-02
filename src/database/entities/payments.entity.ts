import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { Invoice } from './invoices.entity';
import { PaymentMethod } from './payment_methods.entity';
import { PaymentStatus } from './payment_statuses.entity';
import { Currency } from './currencies.entity';

@Entity('payments')
export class Payment extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  invoice_id: number;

  @Column({
    type: 'bigint',
  })
  payment_method_id: number;

  @Column({
    type: 'bigint',
    default: 1,
  })
  payment_status_id: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  amount: number;

  @Column({
    type: 'bigint',
    default: 1,
  })
  currency_id: number;

  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
    nullable: true,
  })
  transaction_ref: string;

  @Column({
    type: 'json',
    nullable: true,
  })
  gateway_response: Record<string, any>; // Store raw gateway response

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  processed_at: Date;

  @ManyToOne(() => Invoice)
  @JoinColumn({ name: 'invoice_id' })
  invoice: Invoice;

  @ManyToOne(() => PaymentMethod)
  @JoinColumn({ name: 'payment_method_id' })
  payment_method: PaymentMethod;

  @ManyToOne(() => PaymentStatus)
  @JoinColumn({ name: 'payment_status_id' })
  payment_status: PaymentStatus;

  @ManyToOne(() => Currency)
  @JoinColumn({ name: 'currency_id' })
  currency: Currency;
}
