import { posts } from "@/utils/data";
import { IUpdatePostDTO } from "@/utils/dto";
import { NextRequest, NextResponse } from "next/server";
//GET single post
export const GET = async (
  request: NextRequest,
  ctx: RouteContext<"/api/posts/[id]">,
) => {
  const { id } = await ctx.params;
  const post = posts.find((p) => p.id === parseInt(id));
  if (!post) {
    return NextResponse.json({ message: "post not found" }, { status: 404 });
  }
  return NextResponse.json({ message: post }, { status: 200 });
};
//UPDATE single post 
export const PUT = async (
  request: NextRequest,
  ctx: RouteContext<"/api/posts/[id]">,
) => {
  const { id } = await ctx.params;
  const post = posts.find((p) => p.id === parseInt(id));
  const data = (await request.json()) as IUpdatePostDTO;
  if (!post) {
    return NextResponse.json({ message: "post not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "post updated" }, { status: 200 });
};
//DELETE single post
export const DELETE = async (
  request: NextRequest,
  ctx: RouteContext<"/api/posts/[id]">,
) => {
  const { id } = await ctx.params;
  const post = posts.find((p) => p.id === parseInt(id));
  if (!post) {
    return NextResponse.json({ message: "post not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "post deleted" }, { status: 200 });
};
