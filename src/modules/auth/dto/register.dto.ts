import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsEmail, IsString, MinLength } from 'class-validator';

export class RegisterDto {
    @ApiProperty({ example: 'aghy@icookit.io' })
    @IsEmail()
    email!: string;

    @ApiProperty({ example: 'Aghy' })
    @IsString()
    name!: string;

    @ApiProperty({ minLength: 6, example: '1q2w3e4r' })
    @IsString()
    @MinLength(6)
    password!: string;

    @ApiProperty({ type: 'array', minItems: 2, maxItems: 2, example: [-73.9, 40.7] })
    @IsArray()
    @ArrayMinSize(2)
    @ArrayMaxSize(2)
    coordinates!: number[];
}