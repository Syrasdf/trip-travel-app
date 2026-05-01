import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useTitle from '@/hooks/useTitle'
import HeroSwiper from '@/components/HeroSwiper';

import RecommendWaterfall from '@/components/RecommendWaterfall';
import styles from './home.module.css';
import { Button, Grid } from 'react-vant';


const Home = () => {
  useTitle('AI伴旅')
  const navigate = useNavigate();

  // 骨架屏可见性
  const [skeletonVisible, setSkeletonVisible] = useState(true);

  // 快捷功能菜单
  const quickActions = [
    { name: '酒店', icon: '🏨', path: '/hotel' },
    { name: '机票', icon: '✈️', path: '/flight' },
    { name: '火车票', icon: '🚄', path: '/train' },
    { name: '汽车票', icon: '🚌', path: '/bus' },
    { name: '门票', icon: '🎫', path: '/ticket' },
    { name: '当地玩乐', icon: '🎭', path: '/local' },
    { name: '租车', icon: '🚗', path: '/car' },
    { name: '更多', icon: '➕', path: '/more' }
  ];

  // 推荐图片数据
  const galleryData = useMemo(() => ([
    { id: 1, url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', title: '热带海滩' },
    { id: 2, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=800&auto=format&fit=crop', title: '峡谷徒步' },
    { id: 3, url: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800&auto=format&fit=crop', title: '城市地标' },
    { id: 4, url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop', title: '森林营地' },
    { id: 5, url: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=800&auto=format&fit=crop', title: '海边公路' },
    { id: 6, url: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=800&auto=format&fit=crop', title: '雪山日出' },
  ]), []);

  // 骨架屏切换时机：主UI准备好（不必等真实图片下载）
  useEffect(() => {
    const t = setTimeout(() => setSkeletonVisible(false), 300);
    return () => clearTimeout(t);
  }, []);

  // 跳转到搜索页面
  const handleSearchClick = () => {
    navigate('/search');
  };

  // 处理城市标签点击
  const handleChipClick = (city) => {
    navigate('/search', { state: { keyword: city } });
  };

  return (
    <>
      {/* 骨架屏 */}
      {skeletonVisible && (
        <div className={styles.skeleton} aria-hidden="false">
          <div className={`${styles.skHero} ${styles.shimmer}`}></div>
          <div className={`${styles.skSearch} ${styles.shimmer}`}></div>
          <div className={styles.skGrid}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`${styles.skCard} ${styles.shimmer}`}></div>
            ))}
          </div>
        </div>
      )}

      {/* 实际内容 */}
      <div className={`${styles.app} ${!skeletonVisible ? styles.appReady : ''}`} aria-hidden={skeletonVisible}>
        <div className={styles.homeContainer}>
          {/* 顶部轮播 */}
          <HeroSwiper />

          {/* 搜索框 */}
          <section className={styles.searchWrap} aria-label="搜索目的地与酒店">
            <div className={styles.searchRow}>
              <div className={styles.searchBar} role="search" onClick={handleSearchClick}>
                <input
                  className={styles.searchIpt}
                  type="search"
                  placeholder="南昌本地游 · 景点 · 酒店"
                  aria-label="搜索目的地、景点或酒店"
                  readOnly
                />
                <button type="button" className={styles.searchBtn} aria-label="搜索">
                  🔍
                </button>
              </div>
              <div className={styles.locIconBtn} role="button" tabIndex="0" aria-label="旅游地图">
                <div className={styles.locIcon}></div>
                <span className={styles.locText}>旅游地图</span>
              </div>
            </div>
            <div className={styles.chips} aria-hidden="true">
              <span className={styles.chip}>搜一搜：</span>
              <span className={styles.chip} onClick={() => handleChipClick('三亚')}>三亚</span>
              <span className={styles.chip} onClick={() => handleChipClick('故宫')}>故宫</span>
              <span className={styles.chip} onClick={() => handleChipClick('丽江古城')}>丽江古城</span>
              <span className={styles.chip} onClick={() => handleChipClick('海边度假')}>海边度假</span>
              <span className={styles.chip} onClick={() => handleChipClick('温泉酒店')}>温泉酒店</span>
              <span className={styles.chip} onClick={() => handleChipClick('亲子游')}>亲子游</span>
              <span className={styles.chip} onClick={() => handleChipClick('民宿')}>民宿</span>
            </div>
          </section>

          {/* 瀑布流推荐区域 */}
          <RecommendWaterfall />

        </div>
      </div>
    </>
  )
}

export default Home
