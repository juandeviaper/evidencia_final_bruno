import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, Max, Min } from "class-validator";

export class CreateCarDto {

    @IsNotEmpty({
        message: 'El campo modelo es requierido'
    })
    modelo: string;

    @IsNotEmpty({
        message: 'El campo fecha_fabricacion es requierido'
    })
    @IsDateString()
    fecha_fabricacion: string;

    @IsNotEmpty({
        message: 'El campo disponible es requierido'
    })
    @IsBoolean()
    disponible: boolean;

    @IsNotEmpty({
        message: 'El campo precio es requierido'
    })
    @IsNumber()
    @Min(100)
    @Max(50000)
    precio: number;

    @IsNotEmpty({
        message: 'El campo marcaId es requierido'
    }   )
    marcaId: number;




}
