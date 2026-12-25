import {
    IsEmail,
    IsNotEmpty,
    IsPhoneNumber,
    IsString,
    Matches,
    MaxLength,
    MinLength,
} from 'class-validator';

export class RegisterDto {
    @IsString()
    @IsNotEmpty({ message: 'firstName is required' })
    @MinLength(2, { message: 'firstName must be at least 2 characters long' })
    @MaxLength(50, { message: 'firstName must be at most 50 characters long' })
    firstName: string;

    @IsString()
    @IsNotEmpty({ message: 'lastName is required' })
    @MinLength(2, { message: 'lastName must be at least 2 characters long' })
    @MaxLength(50, { message: 'lastName must be at most 50 characters long' })
    lastName: string;

    @IsPhoneNumber("IR", { message: 'phone must be a valid phone number' })
    @IsNotEmpty({ message: 'phone is required' })
    phone: string;

    @IsString()
    @IsNotEmpty({ message: 'password is required' })
    @MinLength(8, { message: 'password must be at least 8 characters long' })
    @MaxLength(32, { message: 'password must be at most 32 characters long' })
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/, {
        message: 'password must contain at least one uppercase letter, one lowercase letter, and one number',
    })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'nationalCode is required' })
    @Matches(/^\d{10}$/, { message: 'nationalCode must be a 10-digit number' })
    nationalCode: string;
}
