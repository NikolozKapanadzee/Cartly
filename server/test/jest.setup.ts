import 'reflect-metadata';

jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
  getRepositoryToken: (entity: { name: string }) => `${entity.name}Repository`,
  TypeOrmModule: {
    forRoot: jest.fn(),
    forRootAsync: jest.fn(),
    forFeature: jest.fn(),
  },
}));

jest.mock('@nestjs/mapped-types', () => ({
  PartialType: (dto: unknown) => dto,
}));
