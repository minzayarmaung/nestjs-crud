import {IS_ENUM, IsEmail, IsEnum, IsNotEmpty, IsString} from "class-validator";

export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsEnum(["ADMIN" , "HR" , "QA"], {
        message: 'Valid Role Required'
    })
    role: 'ADMIN' | 'HR' | 'QA';
}