import { Injectable, NestInterceptor, ExecutionContext, CallHandler, Logger } from '@nestjs/common';
import { GqlContextType, GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
	private readonly logger: Logger = new Logger();
	public intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
		const recordTime = Date.now(); // soatga qarab vaqtni yozib qo'yadi
		const requestType = context.getType<GqlContextType>();
		// context = so'rov haqidagi ma'lumot

		if (requestType === 'http') {
			/* Develop If needed! */
		} else if (requestType === 'graphql') {
			/* (1) Print Request */
			const gqlContext = GqlExecutionContext.create(context);
			this.logger.log(`${this.stringify(gqlContext.getContext().req.body)}`, 'REQUEST'); // req.body= login nick=Martin

			/* (2) Errors handling via GraphQL */

			/* (3) No Errors, giving Response below  */
			return next.handle().pipe(
				tap((info) => {
					// contextda = resolver qaytargan natija
					const responseTime = Date.now() - recordTime;
					this.logger.log(`${this.stringify(info)} - ${responseTime}ms \n\n`, 'RESPONSE');
				}),
			);
		}
	}

	private stringify(context: ExecutionContext): string {
		return JSON.stringify(context).slice(0, 75);
	}
}
