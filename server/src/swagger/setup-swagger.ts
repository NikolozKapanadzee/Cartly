import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { swaggerDocumentOptions, SWAGGER_PATH } from './swagger.config';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle(swaggerDocumentOptions.title)
    .setDescription(swaggerDocumentOptions.description)
    .setVersion(swaggerDocumentOptions.version)
    .addTag(
      'Products',
      'Catalog. Price and stock in the request are validated, then stored.',
    )
    .addTag(
      'Orders',
      'Checkout. The server ignores client prices, locks stock, and saves the order.',
    )
    .addTag('Health', 'Liveness check')
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup(SWAGGER_PATH, app, document, {
    customSiteTitle: 'Cartly API docs',
    swaggerOptions: {
      persistAuthorization: false,
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
    },
  });
}
