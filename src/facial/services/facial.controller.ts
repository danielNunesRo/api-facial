import { Body, Controller, Post, UploadedFile, UseInterceptors} from "@nestjs/common";
import { CreateFacialService } from "./createFacial/createFacial.service";
import { CreateFacialInputDto } from "./createFacial/dto/createFacialInput.dto";
import { FileInterceptor } from "@nestjs/platform-express";

@Controller('facial')
export class FacialController {

    constructor(private readonly createFacialService: CreateFacialService) {}

    @Post()
    @UseInterceptors(FileInterceptor('imagem'))
    async createFacial(
      @UploadedFile() file: Express.Multer.File,
      @Body() body: CreateFacialInputDto,
    ) {
      const dto: CreateFacialInputDto = {
        nome: body.nome,
        imagem: file?.buffer,
      }

    return this.createFacialService.createFacial(dto)
}

}