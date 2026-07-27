"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
let UsersService = class UsersService {
    users = [
        {
            id: 1,
            name: 'John Doe',
            email: 'johndoe@gmail.com',
            role: 'ADMIN'
        },
        {
            id: 2,
            name: 'Johnny',
            email: 'johnny@gmail.com',
            role: 'HR'
        },
        {
            id: 3,
            name: 'David',
            email: 'david@gmail.com',
            role: 'QA'
        },
        {
            id: 4,
            name: 'Michael',
            email: 'michael@gmail.com',
            role: 'HR'
        }
    ];
    findAll(role) {
        if (role) {
            return this.users.filter(user => user.role === role);
        }
        return this.users;
    }
    findOne(id) {
        console.log(id);
        if (id != null) {
            this.users = this.users.filter(user => user.id === id);
            if (this.users.length == 0) {
                throw new common_1.NotFoundException("User Not Found");
            }
        }
        return null;
    }
    delete(id) {
        return 'User with id ' + id + ' has been deleted successfully.';
    }
    create(createUserDto) {
        if (createUserDto != null) {
        }
    }
    update(id, updateUserDto) {
        if (id != null) {
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map