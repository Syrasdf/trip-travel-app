import Mock from "mockjs";

// 每页10
const getImages = (page, pageSize = 10) => {
  return Array.from({ length: pageSize }, (_, i) => ({
    // 索引唯一
    id: `${page}-${i}`,
    height: Mock.Random.integer(300, 600),
    url: Mock.Random.image("300x400", Mock.Random.color(), "#fff", "img"),
    alt: Mock.Random.ctitle(5, 10),
  }));
};

export default [
  {
    url: "/api/search",
    method: "get",
    timeout: 1000,
    response: (req, res) => {
      // ?keyword=释小龙
      const keyword = req.query.keyword;
      let num = Math.floor(Math.random() * 10);
      let list = [];
      for (let i = 0; i < num; i++) {
        // 随机内容
        const randomData = Mock.mock({
          title: "@ctitle(3,6)",
        });
        console.log(randomData);
        list.push(`${randomData.title}${keyword}`);
      }
      return {
        code: 0,
        data: list,
      };
    },
  },
  {
    url: "/api/hotlist",
    method: "get",
    timeout: 1000,
    response: (req, res) => {
      return {
        code: 0,
        data: [
          {
            id: "101",
            city: "三亚海滩",
          },
          {
            id: "102",
            city: "故宫博物院",
          },
          {
            id: "103",
            city: "西湖景区",
          },
          {
            id: "104",
            city: "张家界天门山",
          },
          {
            id: "105",
            city: "九寨沟",
          },
          {
            id: "106",
            city: "北京环球度假区",
          },
          {
            id: "107",
            city: "丽江古城",
          },
          {
            id: "108",
            city: "黄山风景区",
          },
          {
            id: "109",
            city: "厦门鼓浪屿",
          },
          {
            id: "110",
            city: "青海湖",
          },
          {
            id: "111",
            city: "桂林山水",
          },
          {
            id: "112",
            city: "泰山",
          },
          {
            id: "113",
            city: "华山",
          },
          {
            id: "114",
            city: "亲子乐园",
          },
          {
            id: "115",
            city: "温泉度假村",
          },
          {
            id: "116",
            city: "民宿客栈",
          },
          {
            id: "117",
            city: "特价机票",
          },
          {
            id: "118",
            city: "自驾游",
          },
          {
            id: "119",
            city: "美食攻略",
          },
          {
            id: "120",
            city: "周边景点",
          },
        ],
      };
    },
  },
  {
    url: "/api/detail/:id",
    method: "get",
    timeout: 1000,
    response: (req, res) => {
      const randomData = Mock.mock({
        title: "@ctitle(5,10)",
        price: "@integer(60,100)",
        desc: "@cparagraph(10,30)",
        images: [
          {
            url: "@image(300x200,@color,#fff,图片)",
            alt: "@ctitle(5,10)",
          },
          {
            url: "@image(300x200,@color,#fff,图片)",
            alt: "@ctitle(5,10)",
          },
          {
            url: "@image(300x200,@color,#fff,图片)",
            alt: "@ctitle(5,10)",
          },
          {
            url: "@image(300x200,@color,#fff,图片)",
            alt: "@ctitle(5,10)",
          },
        ],
      });
      return {
        code: 0,
        data: randomData,
      };
    },
  },
  {
    // ?page=1 queryString
    url: "/api/images",
    method: "get",
    timeout: 1000,
    response: ({ query }) => {
      const page = Number(query.page) || 1;
      return {
        code: 0,
        data: getImages(page),
      };
    },
  },
];