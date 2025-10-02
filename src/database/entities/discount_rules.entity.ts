import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { DiscountType } from './discount_types.entity';

@Entity('discount_rules')
export class DiscountRule extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 100,
  })
  name: string;

  @Column({
    type: 'bigint',
  })
  discount_type_id: number;

  @Column({
    type: 'decimal',
    precision: 5,
    scale: 2,
  })
  discount_percent: number;

  @Column({
    type: 'json',
    nullable: true,
  })
  conditions: Record<string, any>; // {min_students, payment_days_early, etc}

  @Column({
    type: 'date',
    nullable: true,
  })
  valid_from: Date;

  @Column({
    type: 'date',
    nullable: true,
  })
  valid_until: Date;

  @Column({
    type: 'boolean',
    default: true,
  })
  is_active: boolean;

  @ManyToOne(() => DiscountType)
  @JoinColumn({ name: 'discount_type_id' })
  discount_type: DiscountType;
}
