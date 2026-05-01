import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styles from './search.module.css';

const HomeSearchBox = ({ onSearch, showBackButton = false, autoFocus = false, showHistory = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  // 模拟搜索历史数据
  const searchHistory = [
    '人猿泰山锻炼法', '人猿泰山锻炼法', '人猿泰山锻炼法',
    '人猿锻炼法', '人猿泰山法', '人猿锻炼法', '泰山法'
  ];

  // 从路由状态中获取初始搜索关键词
  useEffect(() => {
    if (location.state?.keyword) {
      setQuery(location.state.keyword);
      onSearch?.(location.state.keyword);
    }
  }, [location.state?.keyword, onSearch]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  const handleSearchClick = () => {
    if (query.trim()) {
      onSearch?.(query.trim());
    }
  };

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleHistoryClick = (historyItem) => {
    setQuery(historyItem);
    onSearch?.(historyItem);
  };

  const handleClearHistory = () => {
    // 清除搜索历史的逻辑
    console.log('清除搜索历史');
  };

  return (
    <div className={styles.searchWrap}>
      <div className={styles.searchRow}>
        {showBackButton && (
          <button className={styles.backBtn} onClick={handleBackClick} aria-label="返回">
            ←
          </button>
        )}
        <div className={styles.searchBar} role="search">
          <input
            className={styles.searchIpt}
            type="search"
            placeholder="人猿泰山锻炼法"
            aria-label="搜索目的地、景点或酒店"
            value={query}
            onChange={handleInputChange}
            autoFocus={autoFocus}
          />
          <button
            type="button"
            className={styles.searchBtn}
            aria-label="搜索"
            onClick={handleSearchClick}
          >
            🔍
          </button>
        </div>
      </div>

      {/* 搜索历史 */}
      {showHistory && (
        <div className={styles.searchHistory}>
          <div className={styles.sectionTitle}>
            <h2>搜索记录</h2>
            <button className={styles.clearBtn} onClick={handleClearHistory}>
              图清
            </button>
          </div>
          <div className={styles.historyGrid}>
            {searchHistory.map((item, index) => (
              <button
                key={index}
                className={styles.historyItem}
                onClick={() => handleHistoryClick(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeSearchBox;
