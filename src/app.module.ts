import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { FacialModule } from './facial/facial.module';


@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true, 
    }),
  DatabaseModule,
  FacialModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
