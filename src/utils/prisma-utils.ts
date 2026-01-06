import db from '@/externals/db';

interface GenerateIdOptions {
  modelName: string;
  prefix?: string;
  length?: number;
  tx?: any;
}

export async function generateId(options: GenerateIdOptions): Promise<string> {
  if (!options.tx) options.tx = db;

  const { modelName, prefix = '', length = 4 } = options;
  const model = (options.tx as any)[modelName];
  const lastRecord = await model.findFirst({
    where: {
      kode: {
        startsWith: prefix
      }
    },
    orderBy: {
      kode: 'desc'
    },
    select: {
      kode: true
    }
  });

  let nextNumber = 1;

  if (lastRecord) {
    const lastId = lastRecord.kode;
    const numericPart = lastId.replace(prefix, '');
    const lastNumber = parseInt(numericPart, 10);
    nextNumber = lastNumber + 1;
  }

  const formattedNumber = nextNumber.toString().padStart(length, '0');
  return `${prefix}${formattedNumber}`;
}
