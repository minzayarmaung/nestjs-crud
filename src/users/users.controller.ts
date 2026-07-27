import {Body, Controller, Get, Param, Post, Query} from '@nestjs/common';
import {UsersService} from "./users.service";

@Controller('users')
export class UsersController {

    constructor(private readonly usersService: UsersService) {
        this.usersService = usersService
    }

    @Get('interns')
    findInterns(){
        return [];
    }

    @Get()
    findAll(@Query('role') role?: 'ADMIN' | 'HR' | 'QA') {
        return this.usersService.findAll(role);
    }

    @Get(':id')
    findOne(@Param('id') id: number) {
        return this.usersService.findOne(id);
    }

    @Post()
    create(@Body() users: {}){
        return users;
    }






}
