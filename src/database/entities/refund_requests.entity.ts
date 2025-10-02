import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { ParentStudentSubscription } from './parent_student_subscriptions.entity';
import { RefundStatus } from './refund_statuses.entity';

@Entity('refund_requests')
export class RefundRequest extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  subscription_id: number;

  @Column({
    type: 'bigint',
  })
  requested_by: number;

  @Column({
    type: 'text',
  })
  reason: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  refund_amount: number;

  @Column({
    type: 'bigint',
    default: 1,
  })
  refund_status_id: number;

  @Column({
    type: 'bigint',
    nullable: true,
  })
  processed_by: number;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  processed_at: Date;

  @ManyToOne(() => ParentStudentSubscription)
  @JoinColumn({ name: 'subscription_id' })
  subscription: ParentStudentSubscription;

  @ManyToOne(() => RefundStatus)
  @JoinColumn({ name: 'refund_status_id' })
  refund_status: RefundStatus;
}
