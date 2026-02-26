import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ClientService } from './client.service';
import { responseFormatier } from 'src/utils/responseFormat';
import { Client } from './entities/client.entity';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Controller('client')
export class ClientController {
  constructor(private readonly _clientService: ClientService) {}

  @Get('')
  async getAllCLi() {
    const res = await this._clientService.GetAllClient();
    return responseFormatier<Client[]>('liste des clients', res);
  }

  @Get(':id')
  async getById(@Param('id') id: number) {
    const res = await this._clientService.GetById(+id);
    return responseFormatier<Client>(
      "Details du client avec l'id : " + id,
      res,
    );
  }

  @Post('')
  async createCli(@Body() dto: CreateClientDto) {
    const res = await this._clientService.CreateClient(dto);
    return responseFormatier<Client>('Client ajouté avec succés ', res);
  }

  @Delete(':id')
  async deleteCli(@Param('id') id: number) {
    const res = await this._clientService.DeleteClient(+id);
    return responseFormatier<null>(res.message);
  }

  @Put(':id')
  async updateCli(@Param('id') id: number, @Body() dto: UpdateClientDto) {
    const res = await this._clientService.UpdateClientById(+id, dto);
    return responseFormatier<Client>('Client modifié avec succés ', res);
  }
}
