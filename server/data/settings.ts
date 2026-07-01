import db from "@/lib/db";

export async function getSettings() {
  const settings = await db.setting.findMany();
  const map: Record<string, string> = {};
  for (const s of settings) {
    map[s.key] = s.value;
  }
  return map;
}

export async function getSetting(key: string) {
  const setting = await db.setting.findUnique({ where: { key } });
  return setting?.value ?? null;
}

export async function upsertSetting(key: string, value: string) {
  return db.setting.upsert({
    where: { key },
    create: { key, value },
    update: { value },
  });
}

export async function upsertSettings(data: Record<string, string>) {
  const operations = Object.entries(data).map(([key, value]) =>
    db.setting.upsert({
      where: { key },
      create: { key, value },
      update: { value },
    })
  );
  return db.$transaction(operations);
}
