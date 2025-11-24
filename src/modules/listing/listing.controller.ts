import {
    Body,
    Controller,
    Get,
    HttpCode,
    HttpStatus,
    NotFoundException,
    Param,
    ParseFloatPipe,
    Post,
    Query,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { User } from 'src/common/decorators/user.decorator';
import { PassportJwtAuthGuard } from '../auth/guards/passport-jwt.guard';
import { Dietary } from './domain/listing.model';
import { CreateListingDto } from './dto/create-listing.dto';
import { ListingResponseDto } from './dto/listing-response.dto';
import { ListingService } from './listing.service';

@ApiTags('listings')
@Controller('listings')
export class ListingController {
    constructor(private readonly service: ListingService) { }

    /* ---------- create (protected) ---------- */
    @Post()
    @UseGuards(PassportJwtAuthGuard)
    @ApiBearerAuth('JWT-auth')
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Body() dto: CreateListingDto,
        @User() user: { userId: string, email: string },
    ): Promise<ListingResponseDto> {
        const listing = await this.service.createListing(user.userId, dto);
        return ListingResponseDto.from(listing);
    }

    /* ---------- public: nearby + filters ---------- */
    @Get('nearby')
    @ApiQuery({ name: 'lng', type: Number, required: true })
    @ApiQuery({ name: 'lat', type: Number, required: true })
    @ApiQuery({ name: 'maxDistance', type: Number, required: false })
    @ApiQuery({ name: 'dietary', enum: Dietary, required: false })
    async nearby(
        @Query('lng', ParseFloatPipe) lng: number,
        @Query('lat', ParseFloatPipe) lat: number,
        @Query('maxDistance') maxDistance?: number,
        @Query('dietary') dietary?: Dietary,
    ): Promise<ListingResponseDto[]> {
        const listings = await this.service.findNearby({
            lng, lat, maxDistance, dietary, take: 20,
        });
        return listings.map(ListingResponseDto.from);
    }

    /* ---------- public: single listing ---------- */
    @Get(':id')
    @ApiParam({ name: 'id', type: String })
    async getOne(@Param('id') id: string): Promise<ListingResponseDto> {
        const listing = await this.service.getById(id);
        if (!listing) throw new NotFoundException('Listing not found');
        return ListingResponseDto.from(listing);
    }
}