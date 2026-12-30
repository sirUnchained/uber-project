import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class GetMeDto {
    @ApiProperty({
        description: 'User Access token ',
        example: 'waoioinfaon-awdmwaoidj-ideoaifno',
    })
    @IsNotEmpty({ message: 'Access Token is required!' })
    @IsString()
    AccessToken: string;
}