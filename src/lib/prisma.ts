import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var __bilisselrehberPrisma__: PrismaClient | undefined;
}

const prismaBase =
  global.__bilisselrehberPrisma__ ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  global.__bilisselrehberPrisma__ = prismaBase;
}

export const prisma = prismaBase.$extends({
  query: {
    post: {
      async findMany({ args, query }) {
        args.where = {
          deletedAt: null,
          ...args.where,
        };
        return query(args);
      },
      async findFirst({ args, query }) {
        args.where = {
          deletedAt: null,
          ...args.where,
        };
        return query(args);
      },
      async findUnique({ args }) {
        const { where, ...rest } = args;
        return prismaBase.post.findFirst({
          where: {
            deletedAt: null,
            ...where,
          },
          ...rest,
        });
      },
      async count({ args, query }) {
        args.where = {
          deletedAt: null,
          ...args.where,
        };
        return query(args);
      },
    },
  },
});

export { prismaBase as prismaAdmin };
