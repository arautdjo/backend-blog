import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;
  @Column()
  name: string = '';
  @Column({ unique: true })
  email: string = '';
  @Column()
  password: string = '';
  @Column({ default: false })
  forceLogout: boolean = false;
  @CreateDateColumn()
  createdAt: Date = new Date();
  @UpdateDateColumn()
  updatedAt: Date = new Date();
}
