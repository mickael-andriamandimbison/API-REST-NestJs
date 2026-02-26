import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(Client) private clientRepository: Repository<Client>,
  ) {}

  async GetAllClient() {
    const client = await this.clientRepository.find();
    return client;
  }

  async GetById(id: number) {
    const client = await this.clientRepository.findOneBy({ id: id });
    if (client) return client;
    throw new NotFoundException('Aucun client trouveé');
  }

  async CreateClient(client: CreateClientDto) {
    const isExist = await this.clientRepository.findOneBy({ nom: client.nom });
    if (!isExist) {
      const data = this.clientRepository.create(client);
      return await this.clientRepository.save(data);
    }
    throw new ConflictException('Ce client existe déja');
  }

  async DeleteClient(id: number) {
    const deleted = await this.clientRepository.delete(id);
    if (deleted.affected === 0)
      throw new NotFoundException('Aucun client trouvé ');
    return { message: 'Client supprimé avec succés' };
  }

  async UpdateClientById(id: number, data: UpdateClientDto) {
    const update = await this.clientRepository.findOneBy({ id });
    if (!update) throw new NotFoundException('Aucun client trouveé');
    Object.assign(update, data);
    return await this.clientRepository.save(update);
  }
}
