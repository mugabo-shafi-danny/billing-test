import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { EntityModel } from '@academic-bridge/ab-service-sdk';

@Entity('packages')
export class Package extends EntityModel {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'varchar',
    length: 50,
  })
  name: string;

  @Column({
    type: 'json',
  })
  feature_entitlements: Record<string, any>; // {sms_quota, whatsapp_quota, storage_gb, ai_features, customization}

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  base_price: number;

  @Column({
    type: 'boolean',
    default: true,
  })
  is_active: boolean;
}
