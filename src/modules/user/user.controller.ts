import { Controller, Get, Body, Patch, Param, Delete, ParseUUIDPipe } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  getProfile() {
    return { message: 'This will return the profile of the currently authenticated user.' };
  }

  @Patch('me')
  updateProfile(@Body() updateUserDto: any) {
    return {
      message: 'This will update the profile of the currently authenticated user.',
      updateUserDto,
    };
  }

  @Get('me/identities')
  getLinkedIdentities() {
    return {
      message: 'This will return the linked identities of the currently authenticated user.',
    };
  }

  @Delete('me/identities/:id')
  unlinkIdentity(@Param('id', ParseUUIDPipe) id: string) {
    return {
      message: `This will unlink the identity with ID ${id} from the currently authenticated user.`,
    };
  }

  @Get('me/sessions')
  getActiveSessions() {
    return { message: 'This will return the active sessions of the currently authenticated user.' };
  }

  @Delete('me/sessions/:id')
  revokeSession(@Param('id', ParseUUIDPipe) id: string) {
    return {
      message: `This will revoke the session with ID ${id} for the currently authenticated user.`,
    };
  }

  // Admin only
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.remove(id);
  }
}
