import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { HealthRecordsService } from './health-records.service';

@Controller('health-records')
export class HealthRecordsController {
    constructor(private readonly hrService: HealthRecordsService) { }

    // Yeni sağlık kaydı ekle
    @Post()
    create(@Body() body: any) {
        return this.hrService.create(body.diagnosis, body.treatment, body.petId);
    }

    // Belirli bir hayvanın tüm geçmişini getir
    @Get('pet/:petId')
    findByPet(@Param('petId') petId: number) {
        return this.hrService.findByPet(petId);
    }
}