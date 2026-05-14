export const getFileStyle = (type: string) => {
  const t = type.toLowerCase();
  if (t.includes('pdf')) return { iconPath: '/icons/pdficon.svg' };
  if (t.includes('csv')) return { iconPath: '/icons/csv_icon.svg' };
  if (t.includes('doc') || t.includes('word')) return { iconPath: '/icons/wordicon1.svg' };
  if (t.includes('jpg') || t.includes('png') || t.includes('image')) {
    return { iconPath: '/icons/image_icon.svg' };
  }
  return { iconPath: '/icons/folder_icon.svg' };
};

// If you don't have avatarHelper.ts yet, use this:
export const getAvatar = (name: string) => {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
};