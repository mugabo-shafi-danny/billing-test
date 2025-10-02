import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingType } from './entities/billing-type.entity';
import { SubscriptionStatus } from './entities/subscription_statuses.entity';
import { InvoiceStatus } from './entities/invoice_statuses.entity';
import { PaymentMethod } from './entities/payment_methods.entity';
import { PaymentStatus } from './entities/payment_statuses.entity';
import { DeadlineType } from './entities/deadline_types.entity';
import { AddonType } from './entities/addon_types.entity';
import { UserType } from './entities/user_types.entity';
import { PlanType } from './entities/plan_types.entity';
import { RefundStatus } from './entities/refund_statuses.entity';
import { DiscountType } from './entities/discount_types.entity';
import { MetricType } from './entities/metric_types.entity';
import { CommunicationChannel } from './entities/communication_channels.entity';
import { ContractStatus } from './entities/contract_statuses.entity';
import { Currency } from './entities/currencies.entity';
import { Package } from './entities/packages.entity';
import { SchoolPackage } from './entities/school_packages.entity';
import { BillingCycle } from './entities/billing_cycles.entity';
import { Invoice } from './entities/invoices.entity';
import { Payment } from './entities/payments.entity';
import { AccessControl } from './entities/access_control.entity';
import { Addon } from './entities/addons.entity';
import { SchoolAddon } from './entities/school_addons.entity';
import { ParentStudentSubscription } from './entities/parent_student_subscriptions.entity';
import { RefundRequest } from './entities/refund_requests.entity';
import { DiscountRule } from './entities/discount_rules.entity';
import { InvoiceDiscount } from './entities/invoice_discounts.entity';
import { UsageMeter } from './entities/usage_meters.entity';
import { Contract } from './entities/contracts.entity';
import { AuditLog } from './entities/audit_logs.entity';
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
      entities: [
        BillingType,
        SubscriptionStatus,
        InvoiceStatus,
        PaymentMethod,
        PaymentStatus,
        DeadlineType,
        AddonType,
        UserType,
        PlanType,
        RefundStatus,
        DiscountType,
        MetricType,
        CommunicationChannel,
        ContractStatus,
        Currency,
        Package,
        SchoolPackage,
        BillingCycle,
        Invoice,
        Payment,
        AccessControl,
        Addon,
        SchoolAddon,
        ParentStudentSubscription,
        RefundRequest,
        DiscountRule,
        InvoiceDiscount,
        UsageMeter,
        Contract,
        AuditLog,
      ],
      synchronize: process.env.NODE_ENV !== 'production',
      autoLoadEntities: true,
    }),
  ],
})
export class DatabaseModule {}
