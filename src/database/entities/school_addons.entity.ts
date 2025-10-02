import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';
import { Addon } from './addons.entity';

@Entity('school_addons')
export class SchoolAddon extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
  })
  school_id: number;

  @Column({
    type: 'bigint',
  })
  addon_id: number;

  @Column({
    type: 'int',
    default: 0,
  })
  quota_purchased: number;

  @Column({
    type: 'int',
    default: 0,
  })
  quota_used: number;

  @Column({
    type: 'int',
    default: 80,
  })
  threshold_alert_percent: number;

  @Column({
    type: 'boolean',
    default: false,
  })
  auto_topup: boolean;

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  last_reset_at: Date;

  @ManyToOne(() => Addon)
  @JoinColumn({ name: 'addon_id' })
  addon: Addon;
}
