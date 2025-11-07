import { Module } from "@nestjs/common";
import { DatabaseModule } from "src/database/database.module";
import { FacialController } from "./facial.controller";
import { CreateFacialService } from "./createFacial/createFacial.service";
import { CreateFacialRepository } from "./createFacial/createFacial.repository";

@Module({
    imports: [DatabaseModule],
    exports: [],
    providers: [CreateFacialService,CreateFacialRepository],
    controllers: [FacialController]
})
export class FacialServiceModule {}