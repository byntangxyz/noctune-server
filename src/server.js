import 'dotenv/config';
import app from './app.js';
import { connectDb } from './config/db.js';
import { ensureAdminUser } from './services/adminBootstrap.js';

const port = Number(process.env.PORT) || 3000;

const startServer = async () => {
  try {
    await connectDb();
    await ensureAdminUser();
    app.listen(port, () => {
      process.stdout.write(`Server listening on port ${port}\n`);
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    process.stderr.write(`Failed to start server: ${message}\n`);
    process.exit(1);
  }
};

startServer();
