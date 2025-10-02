import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { Invoice } from './invoices.entity';
import { DiscountRule } from './discount_rules.entity';

@Entity('invoice_discounts')
export class InvoiceDiscount extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  invoice_id: number;

  @Column({
    type: 'bigint',
  })
  discount_rule_id: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  discount_amount: number;

  @ManyToOne(() => Invoice)
  @JoinColumn({ name: 'invoice_id' })
  invoice: Invoice;

  @ManyToOne(() => DiscountRule)
  @JoinColumn({ name: 'discount_rule_id' })
  discount_rule: DiscountRule;
}
