import { useState, useEffect, useRef } from 'react';
import styles from './recommendation.module.css';

// 模拟旅游景点数据
const mockDestinations = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop',
    title: '现实版「绿野仙踪」：来一场洗肺之旅',
    author: '旅行小达人',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
    likes: 1234,
    aspectRatio: 1.33
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1528184039930-bd03972bd974?w=300&h=500&fit=crop',
    title: '「人一生必去的50个地方」之梵净山',
    author: '山水间',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
    likes: 856,
    aspectRatio: 1.67
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1501436513145-30f24e19fcc4?w=300&h=350&fit=crop',
    title: '海天一色的绝美日落，治愈系海滩度假指南',
    author: '海边漫步者',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face',
    likes: 2156,
    aspectRatio: 1.17
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=300&h=450&fit=crop',
    title: '雪山下的童话小镇，北欧风情完美诠释',
    author: '北欧探索家',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
    likes: 998,
    aspectRatio: 1.5
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1502780402662-acc01917d116?w=300&h=380&fit=crop',
    title: '古城墙下的慢时光，老街巷里的烟火气',
    author: '古城记忆',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face',
    likes: 667,
    aspectRatio: 1.27
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1493219686142-5a8641badc78?w=300&h=420&fit=crop',
    title: '樱花季限定！粉色浪漫的东京春日之旅',
    author: '樱花物语',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50&fit=crop&crop=face',
    likes: 1789,
    aspectRatio: 1.4
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=360&fit=crop',
    title: '高原上的星空营地，与银河共眠的浪漫体验',
    author: '星空守望者',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=50&h=50&fit=crop&crop=face',
    likes: 1445,
    aspectRatio: 1.2
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=480&fit=crop',
    title: '热带雨林探秘：与自然最亲密的接触',
    author: '雨林探险家',
    avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=50&h=50&fit=crop&crop=face',
    likes: 743,
    aspectRatio: 1.6
  },
  {
    id: 9,
    image: 'https://images.unsplash.com/photo-1485067801970-70573e3f8b9e?w=300&h=340&fit=crop',
    title: '沙漠中的绿洲，骆驼商队的丝路传说',
    author: '沙漠行者',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=50&h=50&fit=crop&crop=face',
    likes: 892,
    aspectRatio: 1.13
  },
  {
    id: 10,
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=460&fit=crop',
    title: '云海缭绕的仙境山峰，摄影师的天堂',
    author: '云间漫步',
    avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=50&h=50&fit=crop&crop=face',
    likes: 1567,
    aspectRatio: 1.53
  },
  {
    id: 11,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=390&fit=crop',
    title: '秋天的童话森林，金桂飘香的浪漫邂逅',
    author: '秋叶飞舞',
    avatar: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=50&h=50&fit=crop&crop=face',
    likes: 1023,
    aspectRatio: 1.3
  },
  {
    id: 12,
    image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=300&h=410&fit=crop',
    title: '湖光山色间的禅意小憩，心灵的净土',
    author: '禅心如水',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=50&h=50&fit=crop&crop=face',
    likes: 1334,
    aspectRatio: 1.37
  }
];

const WaterfallRecommendation = () => {
  const [destinations] = useState(mockDestinations);
  const [columns, setColumns] = useState([[], []]);

  // 智能分配卡片到两列，尽量保持高度平衡
  useEffect(() => {
    const leftColumn = [];
    const rightColumn = [];
    let leftHeight = 0;
    let rightHeight = 0;

    destinations.forEach(destination => {
      // 计算卡片预估高度（基于图片比例 + 固定内容区域）
      const imageHeight = 200 * destination.aspectRatio;
      const contentHeight = 80; // 标题 + 社交区域的固定高度
      const cardHeight = imageHeight + contentHeight;

      // 选择当前高度较小的列
      if (leftHeight <= rightHeight) {
        leftColumn.push(destination);
        leftHeight += cardHeight;
      } else {
        rightColumn.push(destination);
        rightHeight += cardHeight;
      }
    });

    setColumns([leftColumn, rightColumn]);
  }, [destinations]);

  // 格式化点赞数
  const formatLikes = (likes) => {
    if (likes >= 1000) {
      return (likes / 1000).toFixed(1) + 'k';
    }
    return likes.toString();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>为你推荐</h2>

      <div className={styles.waterfallWrapper}>
        {columns.map((columnItems, columnIndex) => (
          <div key={columnIndex} className={styles.column}>
            {columnItems.map((destination) => (
              <div key={destination.id} className={styles.card}>
                <div className={styles.imageContainer}>
                  <img
                    src={destination.image}
                    alt={destination.title}
                    className={styles.cardImage}
                    style={{ aspectRatio: `1 / ${destination.aspectRatio}` }}
                  />
                </div>

                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>
                    {destination.title}
                  </h3>

                  <div className={styles.socialInfo}>
                    <div className={styles.authorInfo}>
                      <img
                        src={destination.avatar}
                        alt={destination.author}
                        className={styles.avatar}
                      />
                      <span className={styles.authorName}>
                        {destination.author}
                      </span>
                    </div>

                    <div className={styles.likeInfo}>
                      <svg className={styles.heartIcon} viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                      <span className={styles.likeCount}>
                        {formatLikes(destination.likes)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WaterfallRecommendation;
