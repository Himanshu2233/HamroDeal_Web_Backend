import { IsEmail,
    IsString,
    MinLength,
    MaxLength,
    IsNotEmpty,
    IsOptional,
    IsEnum, } from "class-validator";


const roles = ['admin', 'user'] as const;

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({message: 'Full name is required'})
    @MinLength(3)
    @MaxLength(50)
    full_name: string;

    @IsEmail()
    @IsNotEmpty({message: 'Email is required'})
    email: string;

    @IsString()
    @IsNotEmpty({message: 'Password is required'})
    password: string;

    @IsString()
    @IsNotEmpty({message: 'Phone number is required'})
    phone_number: string;

    @IsString()
    @IsNotEmpty({message: 'City is required'})
    city: string;

    @IsOptional()
    @IsString()
    profilePicture?: string;


    @IsOptional()
    @IsString()
    @IsEnum(roles, { message: "Role must be either 'admin' or 'user'" })
    role?: string;


}