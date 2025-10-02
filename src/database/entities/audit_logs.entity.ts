import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('audit_logs')
@Index('idx_entity', ['entity_type', 'entity_id'])
@Index('idx_created_at', ['created_at'])
export class AuditLog extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 50,
  })
  entity_type: string; // e.g., 'invoice', 'payment', 'package'

  @Column({
    type: 'bigint',
  })
  entity_id: number;

  @Column({
    type: 'varchar',
    length: 50,
  })
  action: string; // e.g., 'created', 'updated', 'deleted'

  @Column({
    type: 'bigint',
  })
  performed_by: number;

  @Column({
    type: 'json',
    nullable: true,
  })
  changes: Record<string, any>; // Store before/after values

  @Column({
    type: 'varchar',
    length: 45,
    nullable: true,
  })
  ip_address: string;
}
