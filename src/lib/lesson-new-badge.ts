// A lesson counts as "new" for NEW_LESSON_DAYS after its publishedAt date, so the
// badge expires on its own and never needs a cleanup edit.
export const NEW_LESSON_DAYS = 30;

export function isNewLesson(publishedAt?: Date, now: Date = new Date()): boolean {
  if (!publishedAt) return false;
  const age = now.getTime() - publishedAt.getTime();
  return age >= 0 && age < NEW_LESSON_DAYS * 86_400_000;
}
