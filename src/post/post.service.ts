import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Post } from './entities/post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from './dto/create-post.dto';
import { User } from '../user/entities/user.entities';
import { createSlugFromText } from '../common/utils/create-slug-from-text';
import { AuthenticatedRequest } from '../auth/types/authenticated-request';
// import { UpdatePostDto } from './dto/update-post.dto';
// import { NotFoundError } from 'rxjs';

@Injectable()
export class PostService {
  private readonly logger = new Logger(PostService.name);
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  async findOneOrFail(postData: Partial<Post>) {
    const post = await this.findOne(postData);

    if (!post) {
      throw new NotFoundException('Post não Encontrado');
    }

    return post;
  }

  async findOne(postData: Partial<Post>) {
    const post = await this.postRepository.findOne({
      where: postData,
      relations: {
        author: true,
      },
    });

    return post;
  }

  async findAllOnly(postData: Partial<Post>) {
    const postsOwned = await this.postRepository.find({
      where: postData,
      order: { createdAt: 'DESC' },
      relations: {
        author: true,
      },
    });

    return postsOwned;
  }

  async findOneOwnedOrFail(postData: Partial<Post>, author: User) {
    const post = await this.findOneOwned(postData, author);
    if (!post) {
      throw new NotFoundException('Post não Encontrado');
    }

    return post;
  }

  async findOneOwned(postData: Partial<Post>, author: User) {
    const post = await this.postRepository.findOne({
      where: { ...postData, author: { id: author.id } },
      relations: {
        author: true,
      },
    });

    return post;
  }

  async findAllPostownedService(author: User) {
    const postsOwned = await this.postRepository.find({
      where: {
        author: { id: author.id },
      },
      order: { createdAt: 'DESC' },
      relations: {
        author: true,
      },
    });

    return postsOwned;
  }

  async updateService(postDta: Partial<Post>, author: AuthenticatedRequest) {
    if (Object.keys(postDta).length === 0) {
      throw new BadRequestException('DADOS NAO FORAM ENVIADOS');
    }
    const id = String(author.params.id);
    // const sera = { id, author: { id: author.user.id } };
    // const idgiro = String(author.params.id);

    const row = await this.postRepository.findOne({
      where: { id, author: { id: author.user.id } },
      relations: {
        author: true,
      },
    });

    if (!row) {
      throw new NotFoundException('registro nao encontrado...');
    }

    // const updatedObject = {
    //   id,
    //   title: postDta.title,
    //   content: postDta.content,
    //   excerpt: postDta.excerpt,
    //   coverImageUrl: postDta.coverImageUrl,
    //   published: postDta.published,
    // };

    row.title = String(postDta.title);
    row.published = Boolean(postDta.published);
    row.content = String(postDta.content);
    row.excerpt = String(postDta.excerpt);
    row.coverImageUrl = String(postDta.coverImageUrl);

    const salvado = await this.postRepository.save(row);

    return salvado;
  }

  async remove(postData: Partial<Post>, author: User) {
    console.log('ONE OFTER 909');
    console.log(postData);
    console.log('ONE OFTER 909');
    const post = await this.findOneOrFail(postData);
    await this.postRepository.delete({
      ...postData,
      author: { id: author.id },
    });
    return post;
  }

  async crateService(usuario: User, post: CreatePostDto) {
    const postCreated = this.postRepository.create({
      slug: createSlugFromText(post.title),
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: usuario,
      coverImageUrl: post.coverImageUrl,
    });

    const created = await this.postRepository
      .save(postCreated)
      .catch((error: unknown) => {
        // console.log(error);
        if (error instanceof Error) {
          this.logger.error('Erro [[ na criação ]] do post');
        }
        throw new BadRequestException(' *** Erro ao criar o post ***');
      });

    return created;
  }
}
