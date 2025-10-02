import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { DeadlineType } from './deadline_types.entity';
@Entity('access_control')
export class AccessControl extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
    unique: true,
  })
  school_id: number;

  @Column({
    type: 'bigint',
    default: 1,
  })
  deadline_type_id: number;

  @Column({
    type: 'int',
    default: 7,
  })
  grace_days: number;

  @Column({
    type: 'date',
    nullable: true,
  })
  suspension_date: Date;

  @Column({
    type: 'boolean',
    default: false,
  })
  is_suspended: boolean;

  @Column({
    type: 'text',
    nullable: true,
  })
  suspension_reason: string;

  @ManyToOne(() => DeadlineType)
  @JoinColumn({ name: 'deadline_type_id' })
  deadline_type: DeadlineType;
}
