import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('metric_types')
export class MetricType extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 50,
    unique: true,
  })
  name: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  unit_measure: string; // e.g., 'per_message', 'per_gb', 'per_student'

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;
}
