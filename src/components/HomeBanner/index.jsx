import React, { useState } from 'react';
import styles from './banner.module.css';
import { useNavigate } from 'react-router-dom';

const HomeBanner = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleGoToMain = () => {
    // 跳转到主会场
    navigate('/discount');
  };

  const handleClaim = (type) => {
    // 处理领取操作
    console.log(`领取 ${type}`);
  };

  return (
    <div className={styles.bannerContainer}>
      {/* 顶部标题区域 */}
      <div className={styles.header}>
        <h1 className={styles.title}>携程919超值日</h1>
        <div className={styles.subHeader}>
          <span className={styles.subtitle}>天天有好价</span>
          <button className={styles.mainBtn} onClick={handleGoToMain}>
            去主会场 &gt;
          </button>
        </div>
      </div>

      {/* 中间优惠区域 */}
      <div className={styles.offerSection}>
        <div className={styles.giftBox}>
          <div className={styles.giftIcon}>🎁</div>
          <span className={styles.giftText}>豪华酒店免房</span>
        </div>
        <div className={styles.priceSection}>
          <span className={styles.currency}>¥</span>
          <span className={styles.price}>919</span>
          <div className={styles.couponTag}>旅行神券</div>
        </div>
      </div>

      {/* 底部卡片区域 */}
      <div className={styles.cardSection}>
        <div className={styles.card} onClick={() => handleClaim('下单赢919元')}>
          <div className={styles.cardContent}>
            <div className={styles.cardText}>下单赢919元</div>
            <div className={styles.cardSubtext}>目的地优惠</div>
          </div>
          <div className={styles.cardImage}>
            <div className={styles.cityscape}></div>
          </div>
        </div>
        
        <div className={styles.card} onClick={() => handleClaim('酒店4折起')}>
          <div className={styles.cardContent}>
            <div className={styles.cardText}>酒店4折起</div>
          </div>
          <div className={styles.cardImage}>
            <div className={styles.hotelImage}></div>
          </div>
        </div>
      </div>

      {/* 轮播指示器 */}
      <div className={styles.indicators}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => (
          <div
            key={index}
            className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HomeBanner;
