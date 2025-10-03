export class Aspirante {

    

   
    //Metodo constructor:
    //metodo que se ejecuta automaticamente
    //cuando se crea un objeto :new
    //Sirve para dar valores iniciales
    //a los atributos de clase

    constructor(

        private _idAspirante: number,
        private _asp_nombre: string,
        private _asp_apellido: string,
        private _asp_correo: string,
        private _asp_telefono: string,
        private _asp_estado: string,
        private _asp_curriculum: string,
        private _isActive: boolean,
        private _asp_usuario: number
    ){


    

    }

    

    //metodos accesores (getters):
    // permiten acceder a los atributos privados de la clase

    public get idAspirante(): number {
        return this._idAspirante;
    }

    public get nombre(): string {
        return this._asp_nombre;
    }

    public get apellido(): string {
        return this._asp_apellido;
    }

    public get correo(): string {
        return this._asp_correo;
    }

    public get telefono(): string {
        return this._asp_telefono;
    }

    public get estado(): string {
        return this._asp_estado;
    }

    public get curriculum(): string {
        return this._asp_curriculum;
    }

    public get isActive(): boolean {
        return this._isActive;
    }

    public get usuario(): number {
        return this._asp_usuario;
    }
}

