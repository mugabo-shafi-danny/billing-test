import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingType } from './entities/billing-type.entity';
import { SubscriptionStatus } from './entities/subscription_statuses.entity';
import { InvoiceStatus } from './entities/invoice_statuses.entity';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: false,
      envFilePath: process.env.NODE_ENV === 'test' ? '.env.testing' : '.env',
    }),
    TypeOrmModule.forRoot({
      name: 'sms',
      type: process.env.DB_TYPE as 'mysql' | 'sqlite',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT ?? '3306', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [BillingType, SubscriptionStatus, InvoiceStatus],
      synchronize: process.env.NODE_ENV !== 'production',
      autoLoadEntities: true,
    }),
  ],
})
export class DatabaseModule {}
