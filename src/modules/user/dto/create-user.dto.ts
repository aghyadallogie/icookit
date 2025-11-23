import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsEmail, IsString } from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'aghy@icookit.io' })
    @IsEmail()
    email!: string;

    @ApiProperty({ example: '1q2w3e4r' })
    @IsString()
    password!: string;

    @ApiProperty({ example: 'Aghy' })
    @IsString()
    name!: string;

    @ApiProperty({
        type: 'array',
        minItems: 2,
        maxItems: 2,
        example: [-73.935242, 40.73061],
        description: '[longitude, latitude]',
    })
    @IsArray()
    @ArrayMinSize(2)
    @ArrayMaxSize(2)
    coordinates!: number[];
}