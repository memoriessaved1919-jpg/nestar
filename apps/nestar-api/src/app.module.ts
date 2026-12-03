import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { AppResolver } from './app.resolver';
import { ComponentsModule } from './components/components.module';
import { DatabaseModule } from './database/database.module';

// AppModule DEFINE qismi
@Module({
	// propertylar
	imports: [
		ConfigModule.forRoot(), // environmental variablellarni integratsiyasi .env faylni o'qib, process.env ga qo'shadi
		GraphQLModule.forRoot({
			// GraphQL integratsiyasini hosil qiladi. shu bilan loyihamiz REST Api server emas GraphQL Api backend server sifatida ishlashini taminlaydi.
			driver: ApolloDriver, // GraphQL so'rovlarini Apollo Server qabul qilsin. Bu yagona majburiy sozlama.
			playground: true, // localhost:3007/graphql ni brauzerda ochsangiz,
			// GraphQL Playground chiqadi: so'rov yozib yuboradigan sahifa (Postman o'rnida).
			uploads: false,
			autoSchemaFile: true,
		}),
		ComponentsModule,
		DatabaseModule,
	],
	controllers: [AppController],
	providers: [AppService, AppResolver], //Resolver controllers'ga emas, providers'ga qo'shiladi.
	// Sababi: REST'da so'rovni controller qabul qiladi,
	// GraphQL'da esa so'rovni bitta /graphql endpoint qabul qiladi va kerakli resolver'ga yo'naltiradi
})
export class AppModule {}
