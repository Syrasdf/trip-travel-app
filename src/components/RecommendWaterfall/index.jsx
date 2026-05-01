import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useRecommendStore } from '@/store/useRecommendStore';
import styles from './waterfall.module.css';

const RecommendWaterfall = () => {
  const { images, loading, hasMore, fetchMore, reset } = useRecommendStore();
  const [isVisible, setIsVisible] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [columns, setColumns] = useState([[], []]);
  const containerRef = useRef(null);
  const loaderRef = useRef(null);
  const lazyObserverRef = useRef(null);
  const scrollObserverRef = useRef(null);

  // 瀑布流布局算法
  const layoutWaterfall = useCallback((data) => {
    const leftColumn = [];
    const rightColumn = [];
    let leftHeight = 0;
    let rightHeight = 0;

    data.forEach(item => {
      // 选择高度较小的列放置新卡片
      if (leftHeight <= rightHeight) {
        leftColumn.push(item);
        leftHeight += item.height + 16; // 16px 是间距
      } else {
        rightColumn.push(item);
        rightHeight += item.height + 16;
      }
    });

    return [leftColumn, rightColumn];
  }, []);

  // 当images更新时，重新计算瀑布流布局
  useEffect(() => {
    if (images.length > 0) {
      const [leftColumn, rightColumn] = layoutWaterfall(images);
      setColumns([leftColumn, rightColumn]);
    }
  }, [images, layoutWaterfall]);

  // 懒加载观察器 - 当组件进入视口时开始初始化
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasInitialized) {
          setIsVisible(true);
          setHasInitialized(true);
          // 开始第一次加载
          fetchMore();
        }
      },
      {
        root: null,
        rootMargin: '50px', // 提前50px开始加载
        threshold: 0.1
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    lazyObserverRef.current = observer;

    return () => {
      if (lazyObserverRef.current) {
        lazyObserverRef.current.disconnect();
      }
    };
  }, [hasInitialized, fetchMore]);

  // 无限滚动观察器 - 滚动到底部加载更多
  useEffect(() => {
    if (!isVisible || !hasMore) return;

    const scrollObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loading && hasMore) {
          fetchMore();
        }
      },
      {
        root: null,
        rootMargin: '100px',
        threshold: 0.1
      }
    );

    if (loaderRef.current) {
      scrollObserver.observe(loaderRef.current);
    }

    scrollObserverRef.current = scrollObserver;

    return () => {
      if (scrollObserverRef.current) {
        scrollObserverRef.current.disconnect();
      }
    };
  }, [isVisible, loading, hasMore, fetchMore]);

  // 卡片组件
  const WaterfallCard = ({ item }) => (
    <div className={styles.card} style={{ marginBottom: '16px' }}>
      <div className={styles.imageWrapper}>
        {item.isPlaceholder ? (
          // 彩色占位符模式
          <div
            className={styles.placeholderImage}
            style={{
              height: `${item.height}px`,
              backgroundColor: item.color
            }}
          >
            <div className={styles.placeholderLabel}>
              <span className={styles.placeholderText}>图片.img</span>
            </div>
          </div>
        ) : (
          // 真实图片模式
          <img
            src={item.image}
            alt={item.title}
            className={styles.cardImage}
            style={{ height: `${item.height}px` }}
          />
        )}
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{item.title}</h3>
        <div className={styles.cardFooter}>
          <div className={styles.authorInfo}>
            <img
              src={item.avatar}
              alt={item.author}
              className={styles.authorAvatar}
            />
            <span className={styles.authorName}>{item.author}</span>
          </div>
          <div className={styles.likeInfo}>
            <svg className={styles.heartIcon} viewBox="0 0 24 24" fill="none">
              <path
                d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                fill="currentColor"
              />
            </svg>
            <span className={styles.likeCount}>{item.likes}</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.recommendSection} ref={containerRef}>
      <h2 className={styles.sectionTitle}>为你推荐</h2>

      {!isVisible ? (
        // 懒加载占位符 - 组件还未进入视口
        <div className={styles.placeholder}>
          <div className={styles.placeholderContent}>
            <span className={styles.placeholderText}>正在为您准备精彩内容...</span>
          </div>
        </div>
      ) : images.length === 0 && loading ? (
        // 初次加载中状态
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <span className={styles.loadingText}>加载中...</span>
        </div>
      ) : (
        // 实际内容 - 瀑布流显示
        <>
          <div className={styles.waterfallContainer}>
            <div className={styles.column}>
              {columns[0].map(item => (
                <WaterfallCard key={item.id} item={item} />
              ))}
            </div>
            <div className={styles.column}>
              {columns[1].map(item => (
                <WaterfallCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* 无限滚动加载更多区域 */}
          {hasMore && (
            <div ref={loaderRef} className={styles.loadMore}>
              {loading ? (
                <div className={styles.loadingIndicator}>
                  <div className={styles.loadingSpinner}></div>
                  <span className={styles.loadingText}>加载更多精彩内容...</span>
                </div>
              ) : (
                <div className={styles.loadMoreTrigger}>
                  <span className={styles.triggerText}>继续浏览更多推荐</span>
                </div>
              )}
            </div>
          )}

          {/* 没有更多内容时的提示 */}
          {!hasMore && images.length > 0 && (
            <div className={styles.noMoreContent}>
              <span className={styles.noMoreText}>已经到底了，去看看其他内容吧~</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecommendWaterfall;
