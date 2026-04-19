"use server";

import { prisma } from "./prisma";
import { revalidatePath } from "next/cache";

export async function incrementVideoView(id: number) {
  try {
    await prisma.video.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
    revalidatePath("/videolar");
    return { success: true };
  } catch (error) {
    console.error("Error incrementing video views:", error);
    return { success: false, error: "Failed to increment views" };
  }
}
