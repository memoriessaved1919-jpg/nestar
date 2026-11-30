import { Query, Resolver } from '@nestjs/graphql';

@Resolver() // = REST: Controller kabi
// @Resolver u class GraphQL so'rovlarini bajaradi.
// REST'dagi @Controller() ning GraphQL'dagi o'rni.
// Qavs bo'sh, chunki bu resolver hech qanday aniq turga (masalan, Member) bog'lanmagan.
export class AppResolver {
	@Query(() => String) // REST: GET kabi
	// @Query Bu method GraphQL Query bo'ladi, ya'ni ma'lumot o'qish uchun (REST'dagi GET kabi).
	//  O'zgartirish uchun keyin @Mutation ishlatasiz.
	public sayHello(): string {
		return 'Graph API Server';
	}
}
