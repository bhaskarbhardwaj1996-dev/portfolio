import { Test } from '@nestjs/testing';
import { PropertiesController } from './properties.controller';
import { PropertiesService } from './properties.service';

describe('PropertiesController', () => {
  it('returns properties for the authenticated tenant', async () => {
    const propertiesService = { listForCompany: jest.fn().mockResolvedValue([{ id: 'property-1', name: 'North Tower' }]) };
    const module = await Test.createTestingModule({
      controllers: [PropertiesController],
      providers: [{ provide: PropertiesService, useValue: propertiesService }],
    }).compile();

    const controller = module.get(PropertiesController);
    const result = await controller.list({ user: { companyId: 'company-a' } });

    expect(result).toEqual([{ id: 'property-1', name: 'North Tower' }]);
    expect(propertiesService.listForCompany).toHaveBeenCalledWith('company-a');
  });
});
