import { 
  ValidatorConstraint, 
  ValidatorConstraintInterface, 
  ValidationArguments,
  registerDecorator,
  ValidationOptions 
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@ValidatorConstraint({ name: 'IsEntityExists', async: true })
@Injectable()
export class IsEntityExistsConstraint implements ValidatorConstraintInterface {
  constructor(private dataSource: DataSource) {}

  async validate(value: any, args: ValidationArguments): Promise<boolean> {
    const [entityClass, column] = args.constraints;
    
    if (!value) return false;

    const repository = this.dataSource.getRepository(entityClass);
    const entity = await repository.findOne({
      where: { [column]: value }
    });

    return !!entity;
  }

  defaultMessage(args: ValidationArguments): string {
    const [entityClass] = args.constraints;
    const entityName = entityClass.name.replace('Entity', '');
    return `${entityName} does not exist`;
  }
}

export function IsEntityExists(
  entityClass: any,
  column: string,
  validationOptions?: ValidationOptions
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [entityClass, column],
      validator: IsEntityExistsConstraint,
    });
  };
}