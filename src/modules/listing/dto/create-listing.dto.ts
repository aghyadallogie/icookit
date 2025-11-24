import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsDateString, IsEnum, IsNumber, IsString, IsUrl, Min } from 'class-validator';
import { Dietary } from '../domain/listing.model';

export class CreateListingDto {
    @ApiProperty({ example: 'Grandma’s lasagna' })
    @IsString()
    title!: string;

    @ApiProperty({ example: 'Layers of pasta, beef ragù and béchamel' })
    @IsString()
    description!: string;

    @ApiProperty({ enum: Dietary, example: Dietary.OMNIVORE })
    @IsEnum(Dietary)
    dietary!: Dietary;

    @ApiProperty({
        type: 'array',
        maxItems: 5,
        example: ['https://imgs.search.brave.com/_cWkzPjn8MkIuycZE3OFuNxVocV4RDElm1_4w4ACqEg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAzLzU2LzE1LzE0/LzM2MF9GXzM1NjE1/MTQ0N184Sk5EcXdz/Y2ZrUmVPNVVtWk5n/dkxCYzdkSjZIWUdl/WC5qcGc'],
    })
    @ArrayMinSize(1)
    @ArrayMaxSize(5)
    @IsUrl({}, { each: true })
    images!: string[];

    @ApiProperty({ minimum: 1, example: 8 })
    @IsNumber()
    @Min(1)
    availablePortions!: number;

    @ApiProperty({ example: 'Italian' })
    @IsString()
    cuisine!: string;

    @ApiProperty({ minimum: 0, example: 12.5 })
    @IsNumber()
    @Min(0)
    price!: number;

    @ApiProperty({
        type: 'array',
        minItems: 2,
        maxItems: 2,
        example: [-73.935242, 40.73061],
    })
    @ArrayMinSize(2)
    @ArrayMaxSize(2)
    coordinates!: number[];

    @ApiProperty({
        description: 'ISO 8601 pickup deadline',
        example: '2025-11-25T19:00:00.000Z',
    })
    @IsDateString()
    pickupUntil!: string;
}