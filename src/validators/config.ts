import * as Joi from 'joi';

export const ConfigValidator = Joi.object({
  NAME: Joi.string().required().description('서비스 이름'),
  DESCRIPTION: Joi.string().required().description('서비스 설명'),
  VERSION: Joi.string().required().description('서비스 버전'),
  PORT: Joi.number().required().default(8080).description('서버 포트'),
  FRONTEND_URL: Joi.string().uri().required().description('프론트엔드 URL'),

  DB_HOST: Joi.string().required().description('DB 호스트'),
  DB_PORT: Joi.number().required().default(5432).description('DB 포트'),
  DB_USER: Joi.string().required().description('DB 사용자명'),
  DB_PASSWORD: Joi.string().required().description('DB 비밀번호'),
  DB_NAME: Joi.string().required().description('DB 이름'),

  JWT_SECRET_KEY: Joi.string().required().description('JWT 시크릿 키'),
  JWT_EXPIRATION_TIME: Joi.string().required().description('JWT 만료 시간'),

  REDIS_HOST: Joi.string().required().description('Redis 호스트'),
  REDIS_PORT: Joi.number().required().description('Redis 포트'),
  REDIS_PASSWORD: Joi.string().allow('').description('Redis 비밀번호 (선택)'),
});
