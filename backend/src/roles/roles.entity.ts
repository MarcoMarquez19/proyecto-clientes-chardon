import { PrimaryGeneratedColumn, Column, Entity, ManyToMany } from "typeorm";
import { RolNombre } from "./rol.enum";
import { UsuariosEntity } from "../usuarios/usuarios.entity";

@Entity('roles')
export class RolesEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 15, nullable: false, unique: true })
    rolNombre: RolNombre;

    @ManyToMany(type => UsuariosEntity, usuarios => usuarios.roles_correspondientes)
    usuarios_correspondientes: UsuariosEntity[];
}