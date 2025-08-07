/**
 * 将SVG图片转换为base64格式
 * @param url SVG图片的URL
 * @returns Promise<string> 返回base64格式的图片数据
 */
export const svg2base64 = async (url: string): Promise<string> => {
  try {
    // 获取SVG内容
    const response = await uni.request({
      url,
      method: 'GET'
    });
    
    if (response.statusCode !== 200) {
      throw new Error('Failed to fetch SVG');
    }

    const svgContent = response.data;
    
    // 将SVG内容转换为base64
    const base64Content = uni.arrayBufferToBase64(new Uint8Array([...svgContent].map(c => c.charCodeAt(0))));
    
    // 返回完整的base64 URL
    return `data:image/svg+xml;base64,${base64Content}`;
  } catch (error) {
    console.error('Error converting SVG to base64:', error);
    return '';
  }
}