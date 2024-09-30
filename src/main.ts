import { NestFactory, Reflector } from '@nestjs/core';
import * as dotenv from 'dotenv';
import * as fs from 'fs'
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';

//Local Import
import { ApiModule } from './api.module';
import { Messages } from './common/messages';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HttpsOptions } from '@nestjs/common/interfaces/external/https-options.interface';

//Config Environment
dotenv.config()

async function bootstrap() {
  //HTTPS config
  const httpsOptions: HttpsOptions | undefined = (() => {
    try {
      return {
        key: fs.readFileSync(process.env['SSL_KEY_PATH']),
        cert: fs.readFileSync(process.env['SSL_CERT_PATH']),
      }
    } catch (error) {
      console.error('Ha ocurrido un problema con los certificados', error)
      return undefined
    }
  })()

  const api = await NestFactory.create(ApiModule, httpsOptions ? { httpsOptions } : {});
  const PORT = process.env.PORT || 3000

  //Doc API
  const docs = new DocumentBuilder()
    .setTitle(process.env['API_NAME'])
    .setDescription('API FOR CARENT')
    .setVersion('1.0')
    .build()

  //Swagger
  const docu = SwaggerModule.createDocument(api, docs)
  SwaggerModule.setup(`/${process.env['API_NAME']}`, api, docu);

  //Init Validators
  api.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  api.useGlobalInterceptors(new ClassSerializerInterceptor(api.get(Reflector)))

  //Init corps
  api.enableCors();

  await api.listen(PORT, '0.0.0.0', () => {
    console.log(Messages.INIT_SERVER)
  });
}
bootstrap();
