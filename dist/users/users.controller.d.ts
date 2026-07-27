import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    findInterns(): never[];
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
    create(createUserDto: CreateUserDto): void;
    update(id: number, updateUserDto: UpdateUserDto): void;
    delete(id: number): string;
}
