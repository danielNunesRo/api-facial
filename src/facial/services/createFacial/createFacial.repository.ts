import { Injectable } from "@nestjs/common";
import { DatabaseService } from "src/database/database.service";
import { CreateFacialInputDto } from "./dto/createFacialInput.dto";

@Injectable()
export class CreateFacialRepository {

    constructor(private readonly db: DatabaseService) {}

    async createFacial (dto: CreateFacialInputDto) {
        const sql = `
            INSERT INTO fotos (nome, imagem)
            VALUES ($1, $2);
        `

         const params = [dto.nome, dto.imagem];

         const result = await this.db.query(sql, params);
         return result;
    }

}