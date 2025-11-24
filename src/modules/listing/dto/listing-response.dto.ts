import { ApiProperty } from '@nestjs/swagger';
import { Dietary, Listing } from '../domain/listing.model';

export class ListingResponseDto {
    @ApiProperty()
    id!: string;

    @ApiProperty()
    title!: string;

    @ApiProperty()
    description!: string;

    @ApiProperty({ enum: Dietary })
    dietary!: Dietary;

    @ApiProperty({ type: 'array', items: { type: 'string', format: 'uri' } })
    images!: string[];

    @ApiProperty()
    availablePortions!: number;

    @ApiProperty()
    cuisine!: string;

    @ApiProperty()
    price!: number;

    @ApiProperty({ type: 'array', example: [-73.9, 40.7] })
    coordinates!: number[];

    @ApiProperty()
    pickupUntil!: Date;

    @ApiProperty()
    createdAt!: Date;

    /* ---- helper to map domain → dto ---- */
    static from(domain: Listing): ListingResponseDto {
        return {
            id: domain.id,
            title: domain.title,
            description: domain.description,
            dietary: domain.dietary,
            images: domain.images,
            availablePortions: domain.availablePortions,
            cuisine: domain.cuisine,
            price: domain.price,
            coordinates: domain.location.coordinates,
            pickupUntil: domain.pickupUntil,
            createdAt: domain.createdAt,
        };
    }
}