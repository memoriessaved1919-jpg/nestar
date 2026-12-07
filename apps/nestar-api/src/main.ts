import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

// AppModuleni Call qilyapmiz
async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	app.useGlobalPipes(new ValidationPipe()); // Global ValidationPipe qo'shildi. Shu bilan barcha resolver'larda @UsePipes(ValidationPipe) yozishga hojat qolmaydi.
	await app.listen(process.env.PORT_API ?? 3000);
}
void bootstrap();
