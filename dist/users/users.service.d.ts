import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UsersService {
    private users;
    findAll(role?: 'ADMIN' | 'HR' | 'QA'): {
        id: number;
        name: string;
        email: string;
        role: string;
    }[];
    findOne(id: number): {
        id: number;
        name: string;
        email: string;
        role: string;
    }[] | null;
    delete(id: number): string;
    create(createUserDto: CreateUserDto): void;
    update(id: number, updateUserDto: UpdateUserDto): void;
}
