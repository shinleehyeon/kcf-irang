import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Manager } from 'src/shared/entities/users/manager.entity';
import { SmsService } from 'src/shared/sms/sms.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(Child)
    private childModel: typeof Child,
    @InjectModel(Manager)
    private managerModel: typeof Manager,
    private readonly smsService: SmsService,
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

    await this.smsService.sendSMS(
      parent.phone,
      `[마음이랑] 안녕하세요. 자녀 ${child.name}님이 ${parent.name}님의 자녀로 등록되었습니다.`,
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

    await this.smsService.sendSMS(
      child.parent.phone,
      `[마음이랑] 안녕하세요. ${child.name}님이 ${child.parent.name}님의 자녀에서 해제되었습니다.`,
    );

    return { message: 'success' };
  }
}
