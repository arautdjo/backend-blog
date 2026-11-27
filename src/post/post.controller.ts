import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { PostService } from './post.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { AuthenticatedRequest } from '../auth/types/authenticated-request';
import { CreatePostDto } from './dto/create-post.dto';
import { PostResponseDto } from './dto/post-response.dto';
import { UpdatePostDto } from './dto/update-post.dto';
// import { User } from '../user/entities/user.entities';

@Controller('post')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post('me')
  @UseGuards(JwtAuthGuard)
  async create(@Req() req: AuthenticatedRequest, @Body() post: CreatePostDto) {
    const postCreated = await this.postService.crateService(req.user, post);
    return new PostResponseDto(postCreated);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async readAllPostowned(@Req() req: AuthenticatedRequest) {
    const allPosts = await this.postService.findAllPostownedService(req.user);
    return allPosts.map((reg) => new PostResponseDto(reg));
  }

  @Patch('me/:id')
  @UseGuards(JwtAuthGuard)
  async update(@Body() dto: UpdatePostDto, @Req() req: AuthenticatedRequest) {
    const uppResposta = await this.postService.updateService(dto, req);
    return new PostResponseDto(uppResposta);
    // return uppResposta;
  }

  @Delete('me/:id')
  @UseGuards(JwtAuthGuard)
  async remove(@Req() req: AuthenticatedRequest) {
    const uppResposta = await this.postService.remove(
      { id: String(req.params.id) },
      req.user,
    );
    return new PostResponseDto(uppResposta);
    // return uppResposta;
  }

  @Get('me/:id')
  @UseGuards(JwtAuthGuard)
  async readOnePostowned(
    @Req() req: AuthenticatedRequest,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    console.log('PERAWWWWWWWW_VEI');
    console.log(JSON.stringify(id));
    console.log('PERAWWWWWWWW_VEI');
    const postCreated = await this.postService.findOneOwnedOrFail(
      { id },
      req.user,
    );
    return new PostResponseDto(postCreated);
  }

  @Get(':slug')
  async readOnePosPublished(
    @Req() req: AuthenticatedRequest,
    @Param('slug') slug: string,
  ) {
    // console.log('PERAWWWWWWWW_VEI');
    // console.log(slug);
    // console.log('PERAWWWWWWWW_VEI');
    const postCreated = await this.postService.findOneOrFail({
      slug,
      published: true,
    });
    return new PostResponseDto(postCreated);
  }

  @Get()
  async readAllPublished() {
    const allPosts = await this.postService.findAllOnly({ published: true });
    return allPosts.map((reg) => new PostResponseDto(reg));
  }
}
