import HomeSearchBox from "@/components/HomeSearchBox";
import useSearchStore from "@/store/useSearchStore";
import styles from './search.module.css';
import {
  useState,
  useEffect,
  memo,
  useCallback
} from 'react';

const HotListItems = memo((props) => {
  console.log('-------', props);
  const { hotList } = props

  // 安全检查：确保 hotList 是数组
  if (!Array.isArray(hotList)) {
    return (
      <div className={styles.hot}>
        <h1>热门推荐</h1>
        <div className={styles.loading}>加载中...</div>
      </div>
    )
  }

  // 根据文本长度确定样式类型
  const getTextLength = (text) => {
    if (text.length <= 3) return 'short';
    if (text.length <= 6) return 'medium';
    if (text.length <= 10) return 'long';
    return 'extra-long';
  };

  return (
    <div className={styles.hot}>
      <h1>热门推荐</h1>
      <div className={styles.hotGrid}>
        {
          hotList.map((item) => (
            <div
              key={item.id}
              className={styles.hotItem}
              data-length={getTextLength(item.city)}
            >
              {item.city}
            </div>
          ))
        }
      </div>
    </div>
  )
})

const Search = () => {
  const [query, setQuery] = useState("");
  const {
    hotList,
    setHotList,
    suggestList,
    setSuggestList
  } = useSearchStore();

  useEffect(() => {
    // 直接设置静态数据，跳过API调用
    const staticHotList = [
      { id: "101", city: "库洛米" },
      { id: "102", city: "美乐蒂" },
      { id: "103", city: "詹姆斯" },
      { id: "104", city: "夜游珠江微笑骑行派对" },
      { id: "105", city: "泰勒·斯威夫特" },
      { id: "106", city: "演唱会门票" },
      { id: "107", city: "圣诞主题乐园" },
      { id: "108", city: "跨年倒数活动" },
      { id: "109", city: "网红打卡地" },
      { id: "110", city: "限时快闪店" },
      { id: "111", city: "明星见面会" },
      { id: "112", city: "沉浸式体验馆" }
    ];

    // 直接更新store中的数据
    useSearchStore.setState({ hotList: staticHotList });
  }, [])

  // 单向数据流
  // 反复生成 useCallback
  const handleQuery = useCallback((query) => {
    // api 请求
    console.log('搜索关键词:', query);
    setQuery(query);
    if (!query || !query.trim()) {
      return;
    }

    setSuggestList(query.trim());
  }, [setSuggestList]);

  const suggestListStyle = {
    display: query == "" ? 'none' : 'block'
  }

  return (
    <div className={styles.container}>
      <HomeSearchBox
        onSearch={handleQuery}
        showBackButton={true}
        autoFocus={true}
        showHistory={true}
      />
      <div className={styles.wrapper}>
        {/* 维护性 */}
        <HotListItems hotList={hotList} />
        <div className={styles.list} style={suggestListStyle}>
          {
            Array.isArray(suggestList) && suggestList.map(item => (
              <div key={item} className={styles.item}>
                {item}
              </div>
            ))
          }
        </div>

      </div>
    </div>
  )
}

export default Search