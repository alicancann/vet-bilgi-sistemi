import {
    Controller, Get, Post, Body, Param,
    Query, UseInterceptors, UploadedFile, Request,
    UseGuards
} from '@nestjs/common';
import { PetsService } from './pets.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
// Kimlik doğrulaması için oluşturduğumuz Guard
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('pets')
@UseGuards(JwtAuthGuard) // Bu satır req.user'ın dolu gelmesini sağlar
export class PetsController {
    constructor(private readonly petsService: PetsService) { }

    // Tüm hayvanları listeler (Veterinerse hepsi, sahipse sadece kendisininki)
    @Get()
    findAll(@Request() req) {
        // req.user artık AuthService'den gelen güncel rol bilgisini taşıyor
        return this.petsService.findAll(req.user);
    }

    // Yeni bir hayvan kaydı oluşturur
    @Post()
    create(@Body() createPetDto: any, @Request() req) {
        return this.petsService.create(createPetDto, req.user);
    }

    // Belirli bir hayvanın detaylarını getirir
    @Get(':id')
    findOne(@Param('id') id: string, @Request() req) {
        return this.petsService.findOne(+id, req.user);
    }

    // Hayvana tıbbi kayıt ekleme ve dosya yükleme işlemi
    @Post(':id/medical-records')
    @UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                // Dosya adını benzersiz yapmak için rastgele karakterler ekler
                const name = Array(32).fill(null).map(() => (Math.round(Math.random() * 16)).toString(16)).join('');
                cb(null, `${name}${extname(file.originalname)}`);
            },
        }),
    }))
    addMedicalRecord(@Param('id') id: string, @Body() recordData: any, @UploadedFile() file: any, @Request() req) {
        const data = { ...recordData, fileUrl: file ? `/uploads/${file.filename}` : null };
        return this.petsService.addMedicalRecord(+id, data, req.user);
    }

    // Bir hayvanın tıbbi geçmişini listeler
    @Get(':id/medical-records')
    getMedicalRecords(@Param('id') id: string, @Query('type') type?: string) {
        return this.petsService.getMedicalRecords(+id, type);
    }
}