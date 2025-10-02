import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { UserType } from './user_types.entity';
import { PlanType } from './plan_types.entity';
import { SubscriptionStatus } from './subscription_statuses.entity';

@Entity('parent_student_subscriptions')
export class ParentStudentSubscription extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  user_id: number;

  @Column({
    type: 'bigint',
  })
  user_type_id: number;

  @Column({
    type: 'bigint',
  })
  plan_type_id: number;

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
  })
  end_date: Date;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  amount: number;

  @ManyToOne(() => UserType)
  @JoinColumn({ name: 'user_type_id' })
  user_type: UserType;

  @ManyToOne(() => PlanType)
  @JoinColumn({ name: 'plan_type_id' })
  plan_type: PlanType;

  @ManyToOne(() => SubscriptionStatus)
  @JoinColumn({ name: 'subscription_status_id' })
  subscription_status: SubscriptionStatus;
}
