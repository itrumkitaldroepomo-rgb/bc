import { Prisma } from "@prisma/client";

export type GeneralLeadge = Prisma.GeneralLeadgeGetPayload<{
  include: {
    programKerja: true;
    coa: true;
    penyesuaian: true;
  };
}>;
