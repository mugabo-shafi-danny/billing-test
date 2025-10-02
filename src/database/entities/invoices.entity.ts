import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { BillingCycle } from './billing_cycles.entity';
import { Currency } from './currencies.entity';
import { InvoiceStatus } from './invoice_statuses.entity';

@Entity('invoices')
export class Invoice extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'bigint',
    nullable: true,
  })
  cycle_id: number;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
  })
  invoice_number: string;

  @Column({
    type: 'bigint',
    default: 1,
  })
  currency_id: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  subtotal: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  tax_amount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  discount_amount: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  total_amount: number;

  @Column({
    type: 'json',
    nullable: true,
  })
  tax_details: Record<string, any>; // {vat_rate, country_code}

  @Column({
    type: 'bigint',
    default: 1,
  })
  invoice_status_id: number;

  @Column({
    type: 'date',
  })
  due_date: Date;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  paid_at: Date;

  @ManyToOne(() => BillingCycle)
  @JoinColumn({ name: 'cycle_id' })
  billing_cycle: BillingCycle;

  @ManyToOne(() => Currency)
  @JoinColumn({ name: 'currency_id' })
  currency: Currency;

  @ManyToOne(() => InvoiceStatus)
  @JoinColumn({ name: 'invoice_status_id' })
  invoice_status: InvoiceStatus;
}
