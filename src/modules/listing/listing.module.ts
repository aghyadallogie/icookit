import { Module } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { ListingController } from './listing.controller';
import { ListingService } from './listing.service';
import { ListingRepository } from './repository/listing.repository';

@Module({
    controllers: [ListingController],
    providers: [
        ListingService,
        ListingRepository,
        PrismaService,
    ],
    exports: [ListingService],
})
export class ListingModule { }