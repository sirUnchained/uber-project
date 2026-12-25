import { IsNotEmpty, IsPhoneNumber, IsString, Matches, MaxLength, MinLength } from "class-validator";

export class LoginDto {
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
}
