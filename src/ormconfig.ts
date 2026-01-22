import { TypeOrmModuleOptions } from '@nestjs/typeorm';

const baseConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  autoLoadEntities: true,
};

export const devConfig: TypeOrmModuleOptions = {
  ...baseConfig,
  database: 'db.sqlite',
  synchronize: true,
  logging: true,
};

export const testConfig: TypeOrmModuleOptions = {
  ...baseConfig,
  database: 'test.sqlite',
  synchronize: true,
  dropSchema: true, 
  logging: false,
};

export const prodConfig: TypeOrmModuleOptions = {
  ...baseConfig,
  database: 'production.sqlite',
  synchronize: false,
  logging: false,
};

export const dbConfig = 
  process.env.NODE_ENV === 'test' ? testConfig :
  process.env.NODE_ENV === 'production' ? prodConfig :
  devConfig;