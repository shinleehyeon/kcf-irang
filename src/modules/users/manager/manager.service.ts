import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';
import { Op } from 'sequelize';
import { CreateManagerDto } from '../dto/manager/create-manager.dto';
import { UpdateManagerDto } from '../dto/manager/update-manager.dto';

@Injectable()
export class ManagerService {
  constructor(
    @InjectModel(Child)
    private childModel: typeof Child,
    @InjectModel(Manager)
    private managerModel: typeof Manager,
  ) {}

  async createManager(createManagerDto: CreateManagerDto) {
    const manager = await this.managerModel.create({
      ...createManagerDto,
      childs: [],
    });
    return manager;
  }

  async findManagerByUUID(uuid: string) {
    const manager = await this.managerModel.findOne({
      where: { uuid },
    });
    return manager;
  }

  async findManagerById(id: string) {
    const manager = await this.managerModel.findOne({
      where: { id },
    });
    return manager;
  }

  async findAllParents(page: number = 1, limit: number = 12) {
    const { count, rows } = await this.managerModel.findAndCountAll({
      where: { role: 'parents' },
      limit,
      offset: (page - 1) * limit,
    });

    return {
      items: rows.map((row) => row.get({ plain: true })),
      totalCount: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async searchParentsByName(
    name: string,
    page: number = 1,
    limit: number = 12,
  ) {
    const { count, rows } = await this.managerModel.findAndCountAll({
      where: { name: { [Op.like]: `%${name}%` }, role: 'parents' },
      limit,
      offset: (page - 1) * limit,
    });

    return {
      items: rows.map((row) => row.get({ plain: true })),
      totalCount: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async updateManagerInfo(id: string, updateManagerDto: UpdateManagerDto) {
    const manager = await this.managerModel.findByPk(id);
    if (!manager) {
      throw new BadRequestException('Manager not found');
    }
    await manager.update(updateManagerDto);
  }

  async deleteManager(id: string) {
    await this.managerModel.destroy({
      where: { id },
    });
    return { message: 'success' };
  }
}
