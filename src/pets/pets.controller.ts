import {
    Controller, Get, Post, Body, Param, Delete,
    Query, UseInterceptors, UploadedFile, Request,
    UseGuards
} from '@nestjs/common';
import { PetsService } from './pets.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('pets')
@UseGuards(JwtAuthGuard)
export class PetsController {
    constructor(private readonly petsService: PetsService) { }

    @Get()
    findAll(@Request() req) {
        return this.petsService.findAll(req.user);
    }

    @Post()
    create(@Body() createPetDto: any, @Request() req) {
        return this.petsService.create(createPetDto, req.user);
    }

    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.petsService.findOne(+id, req.user);
    }

    @Post(':id/medical-records')
    @UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                const name = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                cb(null, `${name}${extname(file.originalname)}`);
            },
        }),
    }))
    addMedicalRecord(@Param('id') id: string, @Body() recordData: any, @UploadedFile() file: any, @Request() req) {
        const data = {
            ...recordData,
            fileUrl: file ? `/uploads/${file.filename}` : null
        };
        return this.petsService.addMedicalRecord(+id, data, req.user);
    }

    @Get(':id/medical-records')
    getMedicalRecords(@Param('id') id: string, @Query('type') type?: string) {
        return this.petsService.getMedicalRecords(+id, type);
    }

    @Delete('medical-record/:id')
    deleteMedicalRecord(@Param('id') id: string, @Request() req) {
        return this.petsService.deleteMedicalRecord(+id, req.user);
    }
}