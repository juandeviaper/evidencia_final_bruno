import { IsString, IsOptional, IsEmail } from 'class-validator';

export class CreateEmpresaDto {
	@IsString()
	nombre!: string;

	@IsOptional()
	@IsEmail()
	correo?: string;

	@IsOptional()
	@IsString()
	telefono?: string;

	@IsOptional()
	@IsString()
	direccion?: string;
}
