import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Child } from 'src/shared/entities/users/child.entity';
import { Op } from 'sequelize';
import { CreateChildDto } from '../dto/child/create-child.dto';
import { UpdateChildDto } from '../dto/child/update-child.dto';
import { SmsService } from 'src/shared/sms/sms.service';
import { Manager } from 'src/shared/entities/users/manager.entity';
import { TrainingStatus } from 'src/shared/enums/trainingStatus.enum';

@Injectable()
export class ChildService {
  constructor(
    @InjectModel(Child)
    private childModel: typeof Child,
    private readonly smsService: SmsService,
    @InjectModel(Manager)
    private managerModel: typeof Manager,
  ) {}

  private async validateRequest(
    viewerId: string,
    viewerRole: string,
    childId?: string,
    childUuid?: string,
  ) {
    if (viewerRole === 'doctor') {
      return true;
    }

    if (viewerRole !== 'parents') {
      return false;
    }

    if (!childId && !childUuid) {
      throw new InternalServerErrorException('Child ID or UUID is required');
    }

    const child = await this.findChildByIdOrUuid(childId, childUuid);
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (child.parentId !== viewerId) {
      throw new BadRequestException(
        'You are not authorized to access this child',
      );
    }

    return true;
  }

  private async findChildByIdOrUuid(childId?: string, childUuid?: string) {
    if (childId) {
      return await this.childModel.findOne({
        where: { id: childId },
      });
    }

    if (childUuid) {
      return await this.childModel.findOne({
        where: { uuid: childUuid },
      });
    }

    return null;
  }

  async createChild(createChildDto: CreateChildDto) {
    const manager = await this.managerModel.findOne({
      where: { id: createChildDto.parentId },
    });
    if (!manager) {
      throw new BadRequestException('Manager not found');
    }
    if (manager.role !== 'parents') {
      throw new BadRequestException('Manager is not a parent');
    }

    const child = await this.childModel.create({
      ...createChildDto,
      parentId: manager.uuid,
      trainStatus: 'active',
      currentTrainingStage: '1',
      trainingStartDate: new Date(),
    });
    return child;
  }

  async findChildByUUID(uuid: string, viewerId: string, viewerRole: string) {
    if (!(await this.validateRequest(viewerId, viewerRole, undefined, uuid))) {
      throw new BadRequestException(
        'You are not authorized to access this child',
      );
    }

    const child = await this.childModel.findOne({
      where: { uuid },
    });
    return child;
  }

  async findChildById(
    id: string,
    viewerId: string,
    viewerRole: string,
    flag: boolean = false,
  ) {
    if (!flag && !(await this.validateRequest(viewerId, viewerRole, id))) {
      throw new BadRequestException(
        'You are not authorized to access this child',
      );
    }

    const child = await this.childModel.findOne({
      where: { userId: id },
    });

    if (!child) {
      throw new BadRequestException('Child not found');
    }

    return child;
  }

  async findAllChilds(
    page: number = 1,
    limit: number = 12,
    viewerId: string,
    viewerRole: string,
  ) {
    let whereClause = {};

    if (viewerRole == 'parents') {
      whereClause = { parentId: viewerId };
    }

    const { count, rows } = await this.childModel.findAndCountAll({
      where: whereClause,
      limit,
      offset: (page - 1) * limit,
      include: [{ model: Manager, attributes: ['name', 'phone'] }],
    });

    return {
      items: rows.map((row) => row.get({ plain: true })),
      totalCount: count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async searchChildsByName(
    name: string,
    page: number = 1,
    limit: number = 12,
    viewerId: string,
    viewerRole: string,
  ) {
    let whereClause = {};

    if (viewerRole == 'parents') {
      whereClause = { parentId: viewerId };
    }

    const { count, rows } = await this.childModel.findAndCountAll({
      where: { ...whereClause, name: { [Op.like]: `%${name}%` } },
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

  async updateChildInfo(childUuid: string, updateChildDto: UpdateChildDto) {
    const child = await this.childModel.findOne({
      where: { uuid: childUuid },
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (updateChildDto.birth) {
      const birthDate = new Date(updateChildDto.birth);
      if (birthDate > new Date()) {
        throw new BadRequestException('Birth date cannot be in the future');
      }
    }

    await child.update(updateChildDto);
    return child;
  }

  async updateTrainingStatus(
    childUuid: string,
    trainStatus: 'active' | 'paused' | 'ended',
  ) {
    const child = await this.childModel.findOne({
      where: { uuid: childUuid },
      include: [{ model: Manager, attributes: ['phone'] }],
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (child.trainStatus === trainStatus) {
      throw new BadRequestException('Training status is already the same');
    }

    if (child.trainStatus === 'ended') {
      throw new BadRequestException(
        'Cannot update training status for ended training',
      );
    }

    let previousTrainingStatus = child.trainStatus;

    switch (trainStatus) {
      case 'active':
        if (child.trainStatus === 'paused') {
          await child.update({
            trainStatus,
            trainingResumeDate: new Date(),
            lastTrainingTime: new Date(),
          });
        } else {
          throw new BadRequestException('Can only resume from paused status');
        }
        break;
      case 'paused':
        if (child.trainStatus === 'active') {
          await child.update({
            trainStatus,
            trainingPauseDate: new Date(),
          });
        } else {
          throw new BadRequestException('Can only pause from active status');
        }
        break;
      case 'ended':
        if (child.trainStatus === 'active' || child.trainStatus === 'paused') {
          await child.update({
            trainStatus,
            trainingEndDate: new Date(),
          });
        } else {
          throw new BadRequestException(
            'Can only end from active or paused status',
          );
        }
        break;
      default:
        throw new BadRequestException('Invalid training status');
    }

    await this.smsService.sendSMS(
      child.parent.phone,
      `[마음이랑] 안녕하세요. 자녀 ${child.name}님의 훈련 상태가 ${TrainingStatus[`${previousTrainingStatus}`.toUpperCase()]}에서 ${TrainingStatus[`${trainStatus}`.toUpperCase()]}으로 변경되었습니다.`,
    );

    return { message: 'success' };
  }

  async updateTrainingStage(
    childUuid: string,
    currentTrainingStage: '1' | '2' | '3' | 'autonomy',
  ) {
    const child = await this.childModel.findOne({
      where: { uuid: childUuid },
      include: [{ model: Manager, attributes: ['phone'] }],
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (child.trainStatus !== 'active') {
      throw new BadRequestException('Child is not in active training status');
    }

    if (child.currentTrainingStage === currentTrainingStage) {
      throw new BadRequestException('Training stage is already the same');
    }

    let previousTrainingStage = child.currentTrainingStage;

    await child.update({ currentTrainingStage });

    await this.smsService.sendSMS(
      child.parent.phone,
      `[마음이랑] 안녕하세요. 자녀 ${child.name}님의 훈련 단계가 ${`${previousTrainingStage}`.replace('autonomy', '자율')}단계에서 ${`${currentTrainingStage}`.replace('autonomy', '자율')}단계로 변경되었습니다.`,
    );

    return { message: 'success' };
  }

  async changeParent(childUuid: string, newParentUuid: string) {
    const child = await this.childModel.findOne({
      where: { uuid: childUuid },
      include: [{ model: Manager, attributes: ['phone'] }],
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    const newParent = await this.managerModel.findOne({
      where: { uuid: newParentUuid },
    });
    if (!newParent) {
      throw new BadRequestException('New parent not found');
    }

    if (newParent.role !== 'parents') {
      throw new BadRequestException('New parent is not a parent');
    }

    await child.update({ parentId: newParent.uuid });

    await this.smsService.sendSMS(
      newParent.phone,
      `[마음이랑] 안녕하세요. 자녀 ${child.name}님의 보호자가 ${newParent.name}님으로 변경되었습니다.`,
    );

    await this.smsService.sendSMS(
      child.parent.phone,
      `[마음이랑] 안녕하세요. 자녀 ${child.name}님의 보호자가 ${newParent.name}님으로 변경되었습니다.`,
    );

    return { message: 'success' };
  }

  async editChild(uuid: string, updateChildDto: UpdateChildDto) {
    const child = await this.childModel.findOne({
      where: { uuid },
    });
    if (!child) {
      throw new BadRequestException('Child not found');
    }

    if (uuid !== child.uuid) {
      throw new BadRequestException('Child UUID is not the same');
    }

    if (updateChildDto.birth) {
      const birthDate = new Date(updateChildDto.birth);
      if (birthDate > new Date()) {
        throw new BadRequestException('Birth date cannot be in the future');
      }
    }

    await child.update(updateChildDto);
    return child;
  }

  async deleteChild(uuid: string) {
    await this.childModel.destroy({
      where: { uuid },
    });
    return { message: 'success' };
  }
}
