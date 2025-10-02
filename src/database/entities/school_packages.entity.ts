import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { Package } from './packages.entity';
import { BillingType } from './billing-type.entity';
import { SubscriptionStatus } from './subscription_statuses.entity';

@Entity('school_packages')
export class SchoolPackage extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'bigint',
  })
  package_id: number;

  @Column({
    type: 'bigint',
  })
  billing_type_id: number;

  @Column({
    type: 'bigint',
    default: 1,
  })
  subscription_status_id: number;

  @Column({
    type: 'date',
  })
  start_date: Date;

  @Column({
    type: 'date',
    nullable: true,
  })
  end_date: Date;

  @ManyToOne(() => Package)
  @JoinColumn({ name: 'package_id' })
  package: Package;

  @ManyToOne(() => BillingType)
  @JoinColumn({ name: 'billing_type_id' })
  billing_type: BillingType;

  @ManyToOne(() => SubscriptionStatus)
  @JoinColumn({ name: 'subscription_status_id' })
  subscription_status: SubscriptionStatus;
}
