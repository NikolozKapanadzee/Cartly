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

jest.mock('@nestjs/swagger', () => ({
  ApiProperty: () => () => undefined,
  ApiPropertyOptional: () => () => undefined,
  ApiTags: () => () => undefined,
  ApiOperation: () => () => undefined,
  ApiOkResponse: () => () => undefined,
  ApiCreatedResponse: () => () => undefined,
  ApiBadRequestResponse: () => () => undefined,
  ApiNotFoundResponse: () => () => undefined,
  ApiParam: () => () => undefined,
  ApiExcludeEndpoint: () => () => undefined,
  PartialType: (dto: unknown) => dto,
  DocumentBuilder: class {},
  SwaggerModule: { createDocument: jest.fn(), setup: jest.fn() },
}));
