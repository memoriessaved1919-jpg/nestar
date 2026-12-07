import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver } from '@nestjs/apollo';
import { AppResolver } from './app.resolver';
import { ComponentsModule } from './components/components.module';
import { DatabaseModule } from './database/database.module';
import { T } from './libs/types/common';

// AppModule DEFINE qismi
@Module({
	// propertylar
	imports: [
		ConfigModule.forRoot(), // environmental variablellarni integratsiyasi .env faylni o'qib, process.env ga qo'shadi
		GraphQLModule.forRoot({
			// GraphQL integratsiyasini hosil qiladi. shu bilan loyihamiz
			// REST Api server emas GraphQL Api backend server sifatida ishlashini taminlaydi.
			driver: ApolloDriver,
			playground: true,
			uploads: false,
			autoSchemaFile: true,
			formatError: (error: T) => {
				const graphQLFormattedError = {
					code: error?.extensions?.code,
					message:
						error?.extensions?.exception?.response?.message ||
						error?.extensions?.response?.message ||
						error?.extensions?.originalError?.message ||
						error?.message,
				};
				console.log('GRAPHQL GLOBAL ERR:', graphQLFormattedError);
				return graphQLFormattedError;
			},
		}),
		ComponentsModule,
		DatabaseModule,
	],
	controllers: [AppController],
	providers: [AppService, AppResolver],
})
export class AppModule {}
