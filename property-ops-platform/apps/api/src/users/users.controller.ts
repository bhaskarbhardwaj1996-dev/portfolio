import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuditService } from '../audit/audit.service';
import { AuthGuard } from '../auth/auth.guard';
import { RequireRbac } from '../shared/rbac.decorator';
import { UsersService } from './users.service';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly auditService: AuditService,
  ) {}

  @Get('me')
  @RequireRbac('users', 'view')
  async getMe(@Req() req: any) {
    const user = await this.usersService.findById(req.user.id, req.user.companyId);
    if (!user) {
      return { message: 'User not found' };
    }

    await this.auditService.recordSensitiveAction({
      companyId: req.user.companyId,
      actorId: req.user.id,
      targetType: 'users',
      targetId: user.id,
      action: 'view_current_user_context',
      metadata: { endpoint: '/api/users/me' },
    });

    return user;
  }
}
