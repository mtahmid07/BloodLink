import { Test, TestingModule } from '@nestjs/testing';
import { DonorsController } from './donors.controller.js';
import { DonorsService } from './donors.service.js';

describe('DonorsController', () => {
  let controller: DonorsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DonorsController],
      providers: [
        {
          provide: DonorsService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<DonorsController>(DonorsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});