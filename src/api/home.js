
export const getImages = async (page = 1, pagesize = 10) => {
  // 实现获取图片的逻辑
  // 生成模拟数据
  const mockImages = Array.from({ length: pagesize }, (_, i) => ({
    id: `${page}-${i}`,
    width: Math.floor(Math.random() * 300) + 300, // 300-600
    height: Math.floor(Math.random() * 300) + 300, // 300-600
    url: `https://picsum.photos/${300 + i * 10}/${400 + i * 15}?random=${page}${i}`,
    title: `图片 ${page}-${i}`,
    alt: `Random image ${page}-${i}`
  }));

  return {
    code: 0,
    data: mockImages
  };
}