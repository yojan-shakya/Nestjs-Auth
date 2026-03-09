import { User } from 'src/user/entities/user.entity';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from 'typeorm';

@Entity()
export class RefreshToken {
  @Column()
  refreshTokenId: string;

  @OneToOne(() => User)
  @JoinColumn()
  user: User;

  @PrimaryColumn()
  userId: number;
}
