import { posts } from "@/utils/data";
import { ICreatePostDTO } from "@/utils/dto";
import { TPost } from "@/utils/Type";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
export const GET = (request: NextRequest) => {
  return NextResponse.json(posts, { status: 200 });
};
export const POST = async (request: NextRequest) => {
  const body = (await request.json()) as ICreatePostDTO;
  const createPostShema = z.object({
    title: z.string().min(2).max(100),
    body: z.string().min(5),
  });
  const validation = createPostShema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      { message: validation.error.issues[0].message },
      { status: 400 },
    );
  }
  const newPost: TPost = {
    id: posts.length + 1,
    User_id: 5,
    title: body.title,
    body: body.body,
  };
  posts.push(newPost);
  return NextResponse.json(newPost, { status: 201 });
};
