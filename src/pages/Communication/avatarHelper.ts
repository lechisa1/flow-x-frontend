/**
 * Generates a consistent avatar URL based on a name string.
 * Uses DiceBear for individuals and UI-Avatars for groups.
 */
export const getAvatar = (name: string, isGroup: boolean = false): string => {
  const encodedName = encodeURIComponent(name || 'User');
  
  if (isGroup) {
    // Solid color background with initials for groups
    return `https://ui-avatars.com/api/?name=${encodedName}&background=1A3673&color=fff&bold=true`;
  }

  // Stylish illustrated avatars for individuals
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodedName}`;
};