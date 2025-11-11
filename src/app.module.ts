import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import databaseConfig from './config/database';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonModule } from './person/person.module'; // Import PersonModule if needed
import { UsersModule } from './users/users.module';
import { FilesModule } from './files/files.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'], // Load environment variables from .env file
      isGlobal: true, // Make the configuration global
      load: [databaseConfig],
    }),
    // Import TypeOrmModule with the database configuration
    TypeOrmModule.forRoot({
      type: 'postgres', // Database type
      host: process.env.DB_HOST, // Database host from environment variable
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined, // Database port from environment variable (as number)
      username: process.env.DB_USERNAME, // Database username from environment variable
      password: process.env.DB_PASSWORD, // Database password from environment variable
      database: process.env.DB_DATABASE, // Database name from environment variable
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Path to entity files
      synchronize: true, // Automatically synchronize the database schema
    }),
    PersonModule,
    UsersModule,
    FilesModule, // Import PersonModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
