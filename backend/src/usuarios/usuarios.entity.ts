import { PrimaryGeneratedColumn, Column, Entity, ManyToMany, JoinTable, BeforeInsert, BeforeUpdate } from "typeorm";
import { RolesEntity } from "../roles/roles.entity";
import * as bcrypt from 'bcrypt';

@Entity('usuarios')
export class UsuariosEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 15, nullable: true })
    nombre: string;
    @Column({ type: 'varchar', length: 15, nullable: false, unique: true })
    nombre_usuario: string;
    @Column({ type: 'varchar', length: 100, nullable: false, unique: true })
    correo: string;
    @Column({ type: 'varchar', nullable: false })
    contraseña: string

    @ManyToMany(type => RolesEntity, roles => roles.usuarios_correspondientes, {eager: true})
    @JoinTable({
        name: 'usuarios_roles',
        joinColumn: { name: 'usuario_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'rol_id', referencedColumnName: 'id' }
    })
    roles_correspondientes: RolesEntity[];

    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        this.contraseña = await bcrypt.hash(this.contraseña, 10);
    }
}