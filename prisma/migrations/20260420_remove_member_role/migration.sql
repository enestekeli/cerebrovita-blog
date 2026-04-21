UPDATE "users"
SET "role" = 'DOCTOR'
WHERE "role" = 'MEMBER';

ALTER TYPE "Role" RENAME TO "Role_old";

CREATE TYPE "Role" AS ENUM ('ADMIN', 'DOCTOR');

ALTER TABLE "users"
ALTER COLUMN "role" DROP DEFAULT,
ALTER COLUMN "role" TYPE "Role" USING ("role"::text::"Role");

DROP TYPE "Role_old";
