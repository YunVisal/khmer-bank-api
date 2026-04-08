import { DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';
import { ConfigService } from '@nestjs/config';
import {
  DB_HOST_ENV_KEY,
  DB_NAME_ENV_KEY,
  DB_PASSWORD_ENV_KEY,
  DB_TYPE,
  DB_USERNAME_ENV_KEY,
} from 'src/constant';

config({ path: `.env.${process.env.NODE_ENV}` });

const isTsNode = !!process[Symbol.for('ts-node.register.instance')];
const fileExt = isTsNode ? 'ts' : 'js';

const configService = new ConfigService();

export const AppDatabaseConfig: DataSourceOptions = {
  type: DB_TYPE,
  host: configService.getOrThrow(DB_HOST_ENV_KEY),
  username: configService.getOrThrow(DB_USERNAME_ENV_KEY),
  password: configService.getOrThrow(DB_PASSWORD_ENV_KEY),
  database: configService.getOrThrow(DB_NAME_ENV_KEY),
  entities: [__dirname + `/../**/*.entity.${fileExt}`],
  migrations: [__dirname + `/../../migrations/*.${fileExt}`],
  synchronize: false,
  ssl: true,
};
