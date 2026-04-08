import { DataSource } from 'typeorm';
import { AppDatabaseConfig } from './database.config';

const dataSource = new DataSource(AppDatabaseConfig);

export default dataSource;
