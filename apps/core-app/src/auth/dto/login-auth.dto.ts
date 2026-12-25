import { IsNotEmpty, IsPhoneNumber, IsString, Matches, MaxLength, MinLength } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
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
}
