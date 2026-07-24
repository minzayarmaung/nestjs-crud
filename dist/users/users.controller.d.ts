import { UsersService } from "./users.service";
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
    findOne(id: string): string;
    create(users: {}): {};
}
