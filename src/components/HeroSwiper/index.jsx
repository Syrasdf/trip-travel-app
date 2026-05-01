import React from 'react';
import { Swiper, Image } from 'react-vant';
import styles from './hero.module.css';

const slides = [
  {
    alt: 'AI伴旅 - 智能旅游伙伴',
    url: '/images/hero/ai-travel-companion.svg',
    title: 'AI伴旅',
    subtitle: '智能伴旅助手，与AI伙伴一起探索世界'
  },
  {
    alt: 'AI旅行应用 - 智能功能展示',
    url: '/images/hero/ai-travel-app.svg',
    title: '智能应用',
    subtitle: '多功能AI旅行助手，让旅程更精彩'
  },
  {
    alt: 'AI科技未来 - 智慧旅游时代',
    url: '/images/hero/ai-robot-future.svg',
    title: 'AI未来',
    subtitle: '科技改变旅行，AI引领未来出行方式'
  },
  {
    alt: 'AI导航体验 - 智能路线规划',
    url: '/images/hero/ai-navigation.svg',
    title: '智能导航',
    subtitle: 'AI路线规划系统，让每一步都精准到位'
  }
];

const HeroSwiper = () => {
  return (
    <section className={styles.hero} aria-label="AI伴旅智能旅游服务">
      <div style={{ height: 240 }}>
        <Swiper
          autoplay={4000}
          loop
          style={{ height: '100%' }}
          indicator-color="rgba(255, 255, 255, 0.3)"
          indicator-active-color="#00d4aa"
        >
          {slides.map((item, idx) => (
            <Swiper.Item key={idx} style={{ height: '100%', position: 'relative' }}>
              <Image
                src={item.url}
                alt={item.alt}
                fit="cover"
                lazyload
                style={{ width: '100%', height: '100%' }}
              />

              {/* AI伴旅内容叠加层 */}
              <div className={styles.slideOverlay}>
                <div className={styles.slideContent}>
                  <h2 className={styles.slideTitle}>{item.title}</h2>
                  <p className={styles.slideSubtitle}>{item.subtitle}</p>
                  <div className={styles.aiIcon}>
                    <span className={styles.aiLabel}>AI</span>
                  </div>
                </div>
              </div>
            </Swiper.Item>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default HeroSwiper;


