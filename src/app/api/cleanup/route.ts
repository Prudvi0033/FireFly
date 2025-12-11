import redis from "@/lib/redis";
import { NextResponse } from "next/server";

export async function GET () {
    await redis.connect()
    await redis.flushAll()
    await redis.quit();

  return NextResponse.json({ message: "Redis cleaned" });
}