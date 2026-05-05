/**
 * Generates consistent avatars based on name and type.
 */
export const getAvatar = (name: string, isGroup = false) => {
  const seed = encodeURIComponent(name);
  if (isGroup) {
    return `https://ui-avatars.com/api/?name=${seed}&background=1A3673&color=fff&bold=true`;
  }
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;
};