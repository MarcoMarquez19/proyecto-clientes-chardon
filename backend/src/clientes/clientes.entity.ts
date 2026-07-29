import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('Clientes')
export class ClientesEntity{

    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 13, unique: true })
    cedula!: string;

    @Column({ type: 'varchar', length: 100 })
    nombres!: string;

    @Column({ type: 'varchar', length: 100 })
    apellidos!: string;

    @Column({ type: 'varchar', length: 150, unique: true })
    email!: string;

    @Column({ type: 'varchar', length: 15, nullable: true })
    telefono?: string;

    @Column({ type: 'varchar', length: 250, nullable: true })
    direccion?: string;

    @Column({ type: 'date', nullable: true })
    fecha_nacimiento?: Date;

    @Column({ type: 'bit', default: true })
    activo!: boolean;

    @Column({ type: 'datetime', default: () => 'GETDATE()' })
    fecha_creacion!: Date;

    @Column({ type: 'datetime', nullable: true })
    fecha_modificacion?: Date;

}