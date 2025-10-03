import { IsString, IsEmail, IsOptional, IsBoolean, IsInt } from 'class-validator';

export class CreateAspiranteDto {
	@IsString()
	nombre!: string;

	@IsString()
	apellido!: string;

	@IsEmail()
	correo!: string;

	@IsOptional()
	@IsString()
	telefono?: string;

	@IsOptional()
	@IsString()
	estado?: string;

	@IsOptional()
	@IsString()
	curriculum?: string;

	@IsOptional()
	@IsBoolean()
	isActive?: boolean;

	@IsOptional()
	@IsInt()
	usuarioId?: number;
}
