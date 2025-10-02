import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { MetricType } from './metric_types.entity';

@Entity('usage_meters')
@Index('idx_school_metric', ['school_id', 'metric_type_id', 'recorded_at'])
export class UsageMeter extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'bigint',
  })
  metric_type_id: number;

  @Column({
    type: 'int',
  })
  quantity: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 4,
    nullable: true,
  })
  unit_cost: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  total_amount: number;

  @Column({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  recorded_at: Date;

  @ManyToOne(() => MetricType)
  @JoinColumn({ name: 'metric_type_id' })
  metric_type: MetricType;
}
