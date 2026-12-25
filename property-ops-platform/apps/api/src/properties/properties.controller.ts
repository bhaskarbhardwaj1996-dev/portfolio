import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { RequireRbac } from '../shared/rbac.decorator';
import { PropertiesService } from './properties.service';

@Controller('properties')
@UseGuards(AuthGuard)
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  @RequireRbac('properties', 'view')
  async list(@Req() req: any) {
    const companyId = req.user?.companyId;
    if (!companyId) {
      return [];
    }

    return this.propertiesService.listForCompany(companyId);
  }
}
