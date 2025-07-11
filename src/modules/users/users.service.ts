import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(Child)
    private childModel: typeof Child,
    @InjectModel(Manager)
    private managerModel: typeof Manager,
  ) {}

  async linkParentAndChild(parentId: string, childId: string) {
    const parent = await this.managerModel.findByPk(parentId);
    const child = await this.childModel.findByPk(childId);

    if (!parent || !child) {
      throw new BadRequestException('Parent or Child not found');
    }

    if (parent.role !== 'parents') {
      throw new BadRequestException('Only parents can be linked to children');
    }

    if (child.parentId === parentId) {
      throw new BadRequestException('Child is already linked to this parent');
    }

    await this.childModel.update(
      { parentId: parentId },
      { where: { uuid: childId } },
    );
    return { message: 'success' };
  }

  async unlinkParentAndChild(childId: string) {
    const child = await this.childModel.findByPk(childId);
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (!child.parentId) {
      throw new BadRequestException('Child is not linked to any parent');
    }

    await this.childModel.update(
      { parentId: null },
      { where: { uuid: childId } },
    );
    return { message: 'success' };
  }
}
