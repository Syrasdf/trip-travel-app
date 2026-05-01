import { useState } from 'react';
import useTitle from '@/hooks/useTitle';
import styles from './message.module.css';

const Message = () => {
  useTitle('消息');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const messageTypes = [
    {
      id: 1,
      name: '行程',
      icon: 'trip',
      label: 'Trip'
    },
    {
      id: 2,
      name: '对话',
      icon: 'chat',
      label: 'Chat'
    },
    {
      id: 3,
      name: '通知',
      icon: 'notification',
      label: 'Notification'
    }
  ];

  const handleLogin = () => {
    // 这里可以添加登录逻辑
    console.log('跳转到登录页面');
  };

  // 线性图标SVG组件
  const TripIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M8 6V26L16 22L24 26V6H8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 14H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 18H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  const ChatIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M26 16C26 21.5228 21.5228 26 16 26C14.3431 26 12.7944 25.5716 11.4649 24.8112L6 26L7.18879 20.5351C6.42841 19.2056 6 17.6569 6 16C6 10.4772 10.4772 6 16 6C21.5228 6 26 10.4772 26 16Z" stroke="currentColor" strokeWidth="2" />
      <path d="M12 16H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 16H16.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 16H20.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const NotificationIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M16 6C18.1217 6 20.1566 6.84285 21.6569 8.34315C23.1571 9.84344 24 11.8783 24 14V18L26 20V22H6V20L8 18V14C8 11.8783 8.84285 9.84344 10.3431 8.34315C11.8434 6.84285 13.8783 6 16 6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.73 24.8284C14.0542 25.3011 14.5061 25.6781 15.0413 25.9164C15.5765 26.1546 16.1726 26.2439 16.7618 26.1726C17.351 26.1013 17.9062 25.8729 18.3694 25.5147C18.8327 25.1565 19.1823 24.6836 19.38 24.1484" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  const renderIcon = (iconType) => {
    switch (iconType) {
      case 'trip': return <TripIcon />;
      case 'chat': return <ChatIcon />;
      case 'notification': return <NotificationIcon />;
      default: return null;
    }
  };

  return (
    <div className={styles.container}>
      {/* 头部图标导航 */}
      <div className={styles.header}>
        <div className={styles.iconNav}>
          {messageTypes.map(type => (
            <div key={type.id} className={styles.iconItem}>
              <div className={`${styles.iconWrapper} ${styles[type.icon]}`}>
                {renderIcon(type.icon)}
              </div>
              <span className={styles.iconLabel}>{type.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 空状态区域 */}
      <div className={styles.emptyState}>
        {/* 友好的插画 */}
        <div className={styles.illustration}>
          <svg width="200" height="160" viewBox="0 0 200 160" fill="none">
            {/* 背景元素 */}
            <ellipse cx="100" cy="145" rx="80" ry="8" fill="#E3F2FD" opacity="0.5" />

            {/* 邮箱 */}
            <rect x="120" y="100" width="60" height="40" rx="4" fill="#FFFFFF" stroke="#E0E0E0" strokeWidth="2" />
            <rect x="125" y="105" width="50" height="25" rx="2" fill="#F5F5F5" />
            <rect x="140" y="95" width="20" height="15" rx="2" fill="#4FC3F7" />
            <circle cx="150" cy="102" r="2" fill="#FFFFFF" />

            {/* 邮箱支柱 */}
            <rect x="148" y="140" width="4" height="20" fill="#BDBDBD" />

            {/* 人物 */}
            <circle cx="80" cy="85" r="12" fill="#FFE0B2" />
            <rect x="75" y="97" width="10" height="25" rx="5" fill="#4FC3F7" />
            <rect x="70" y="122" width="20" height="15" rx="7" fill="#424242" />
            <rect x="72" y="137" width="6" height="8" rx="3" fill="#8D6E63" />
            <rect x="82" y="137" width="6" height="8" rx="3" fill="#8D6E63" />

            {/* 人物手臂 */}
            <ellipse cx="68" cy="107" rx="3" ry="8" fill="#FFE0B2" transform="rotate(-20 68 107)" />
            <ellipse cx="92" cy="107" rx="3" ry="8" fill="#FFE0B2" transform="rotate(20 92 107)" />

            {/* 装饰云朵 */}
            <ellipse cx="40" cy="40" rx="15" ry="8" fill="#E3F2FD" opacity="0.7" />
            <ellipse cx="50" cy="35" rx="20" ry="10" fill="#E3F2FD" opacity="0.7" />
            <ellipse cx="160" cy="30" rx="12" ry="6" fill="#E3F2FD" opacity="0.7" />
            <ellipse cx="170" cy="25" rx="18" ry="9" fill="#E3F2FD" opacity="0.7" />

            {/* 信封漂浮 */}
            <rect x="30" y="60" width="12" height="8" rx="1" fill="#FFFFFF" stroke="#FFB74D" strokeWidth="1" opacity="0.8" />
            <path d="M30 60 L36 66 L42 60" stroke="#FFB74D" strokeWidth="1" fill="none" opacity="0.8" />
          </svg>
        </div>

        <div className={styles.emptyContent}>
          <h2 className={styles.emptyTitle}>暂无消息</h2>
          <p className={styles.emptyText}>登录后查看您的消息通知</p>

          <button
            className={styles.loginButton}
            onClick={handleLogin}
          >
            立即登录/注册
          </button>
        </div>
      </div>
    </div>
  );
};

export default Message;
