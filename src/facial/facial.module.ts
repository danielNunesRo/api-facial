import { Module } from '@nestjs/common';
import { FacialServiceModule } from './services/facialService.module';

@Module({
    imports: [FacialServiceModule],
    exports: [FacialServiceModule],
    providers: [],
    controllers: []
})
export class FacialModule {}
