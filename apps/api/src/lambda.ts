import { createApp } from './create-app';
import serverlessExpress from '@codegenie/serverless-express';

let server: ReturnType<typeof serverlessExpress>;

async function bootstrap() {
  const app = await createApp();

  await app.init();

  const expressApp = app.getHttpAdapter().getInstance();

  return serverlessExpress({
    app: expressApp,
  });
}

export const handler = async (event: any, context: any) => {
  if (!server) {
    server = await bootstrap();
  }

  return server(event, context);
};
