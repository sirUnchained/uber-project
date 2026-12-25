import {
    IsEmail,
    IsNotEmpty,
    IsPhoneNumber,
    IsString,
    Matches,
    MaxLength,
    MinLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
    @ApiProperty({
        description: 'User first name',
        example: 'John',
    })
    @IsString()
    @IsNotEmpty({ message: 'firstName is required' })
    @MinLength(2, { message: 'firstName must be at least 2 characters long' })
    @MaxLength(50, { message: 'firstName must be at most 50 characters long' })
    firstName: string;

    @ApiProperty({
        description: 'User last name',
        example: 'Doe',
    })
    @IsString()
    @IsNotEmpty({ message: 'lastName is required' })
    @MinLength(2, { message: 'lastName must be at least 2 characters long' })
    @MaxLength(50, { message: 'lastName must be at most 50 characters long' })
    lastName: string;

    @ApiProperty({
        description: 'User phone number (Iranian format)',
        example: '+989121234567',
    })
    @IsPhoneNumber("IR", { message: 'phone must be a valid phone number' })
    @IsNotEmpty({ message: 'phone is required' })
    phone: string;

    @ApiProperty({
        description: 'User password (min 8, max 32 chars)',
        example: 'Password123',
    })
    @IsString()
    @IsNotEmpty({ message: 'password is required' })
    @MinLength(8, { message: 'password must be at least 8 characters long' })
    @MaxLength(32, { message: 'password must be at most 32 characters long' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/, {
        message: 'password must contain at least one uppercase letter, one lowercase letter, and one number',
    })
    password: string;

    @ApiProperty({
        description: 'Iranian national code (10 digits)',
        example: '1234567890',
    })
    @IsString()
    @IsNotEmpty({ message: 'nationalCode is required' })
    @Matches(/^\d{10}$/, { message: 'nationalCode must be a 10-digit number' })
    nationalCode: string;
}
