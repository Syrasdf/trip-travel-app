// search 全局共享状态
import {
  create
} from 'zustand'
import {
  getSuggestList,
  getHotList
} from '@/api/search'

const useSearchStore = create((set, get) => {
  // get  读操作
  const searchHistory = JSON.parse(localStorage.getItem('searchHistory')) || []
  return {
    searchHistory,
    suggestList: [], // suggest 返回 list
    hotList: [], // hot 返回 list
    setSuggestList: async (keyword) => {
      const res = await getSuggestList(keyword)
      console.log(res);
      set({
        suggestList: res.data.data
      })
    },
    setHotList: async () => {
      try {
        console.log('Store: 开始请求热门列表');
        const res = await getHotList();
        console.log('Store: API 响应:', res);
        console.log('Store: 响应数据:', res.data);

        // 检查响应数据结构并设置
        if (res && res.data) {
          set({
            hotList: res.data
          })
        } else {
          throw new Error('响应数据格式错误');
        }
      } catch (error) {
        console.error('Store: 获取热门列表失败:', error);
        // 设置备用数据，确保页面能正常显示
        const fallbackData = [
          { id: "101", city: "三亚海滩" },
          { id: "102", city: "故宫博物院" },
          { id: "103", city: "西湖景区" },
          { id: "104", city: "张家界天门山" },
          { id: "105", city: "九寨沟" },
          { id: "106", city: "北京环球度假区" },
          { id: "107", city: "丽江古城" },
          { id: "108", city: "黄山风景区" },
          { id: "109", city: "厦门鼓浪屿" },
          { id: "110", city: "青海湖" },
          { id: "111", city: "桂林山水" },
          { id: "112", city: "温泉度假村" },
          { id: "113", city: "亲子乐园" },
          { id: "114", city: "民宿客栈" },
          { id: "115", city: "美食攻略" }
        ];
        console.log('Store: 使用备用数据');
        set({
          hotList: fallbackData
        })
      }
    }
  }
})



export default useSearchStore