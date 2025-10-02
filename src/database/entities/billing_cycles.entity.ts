import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { PlanType } from './plan_types.entity';

@Entity('billing_cycles')
export class BillingCycle extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'bigint',
  })
  plan_type_id: number;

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
  is_processed: boolean;

  @ManyToOne(() => PlanType)
  @JoinColumn({ name: 'plan_type_id' })
  plan_type: PlanType;
}
