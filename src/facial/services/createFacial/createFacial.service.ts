import { Injectable } from "@nestjs/common";
import { CreateFacialRepository } from "./createFacial.repository";
import { CreateFacialInputDto } from "./dto/createFacialInput.dto";

@Injectable()
export class CreateFacialService {

    constructor(private readonly repository: CreateFacialRepository) {}

    async createFacial(dto: CreateFacialInputDto) {
        const result = await this.repository.createFacial(dto);
    }


}