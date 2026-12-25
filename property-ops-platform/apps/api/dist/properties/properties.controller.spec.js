"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const properties_controller_1 = require("./properties.controller");
const properties_service_1 = require("./properties.service");
describe('PropertiesController', () => {
    it('returns properties for the authenticated tenant', async () => {
        const propertiesService = { listForCompany: jest.fn().mockResolvedValue([{ id: 'property-1', name: 'North Tower' }]) };
        const module = await testing_1.Test.createTestingModule({
            controllers: [properties_controller_1.PropertiesController],
            providers: [{ provide: properties_service_1.PropertiesService, useValue: propertiesService }],
        }).compile();
        const controller = module.get(properties_controller_1.PropertiesController);
        const result = await controller.list({ user: { companyId: 'company-a' } });
        expect(result).toEqual([{ id: 'property-1', name: 'North Tower' }]);
        expect(propertiesService.listForCompany).toHaveBeenCalledWith('company-a');
    });
});
//# sourceMappingURL=properties.controller.spec.js.map