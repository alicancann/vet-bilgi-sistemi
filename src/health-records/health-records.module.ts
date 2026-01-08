import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthRecordsService } from './health-records.service';
import { HealthRecordsController } from './health-records.controller';
import { HealthRecord } from './entities/health-record.entity';

@Module({
    imports: [TypeOrmModule.forFeature([HealthRecord])],
    controllers: [HealthRecordsController],
    providers: [HealthRecordsService],
})
export class HealthRecordsModule { }