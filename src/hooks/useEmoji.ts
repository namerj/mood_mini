interface EmojiType {
  name: string;
  icon_url: string;
}

const emojiList: EmojiType[] = [
  { name: '开心', icon_url: '😊' },
  { name: '愤怒', icon_url: '😠' },
  { name: '喜爱', icon_url: '😍' },
  { name: '疲惫', icon_url: '😩' },
  { name: '平静', icon_url: '😌' },

];

export function useEmoji() {
  const getEmoji = (name: EmojiType['name']) => 
    emojiList.find(e => e.name === name)?.icon_url || '💔';

  return {
    emojiList,
    getEmoji
  };
}