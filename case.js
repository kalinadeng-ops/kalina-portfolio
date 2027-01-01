const cases = {
  packaging: {
    number: '01', name: '包装设计', en: 'Packaging Design', next: 'branding', nextName: '品牌设计',
    intro: '灵感开盒，好戏登场。',
    projectNote: '设计图与已有品牌资料已收录；项目职责和更多过程资料待补。',
    evidence: ['包装原稿与准确文字', '成品照片或渲染图', '设计过程与版本取舍'],
    application: '包装正面、侧面、系列与实际展示场景',
    projects: [
      { slug: 'hulu-xiaozao', name: '呼噜小灶', en: 'Hulu Xiaozao', type: '猫粮品牌与包装设计', cover: "/projects/hulu-xiaozao/media/project-cover.webp?v=3", alt: "呼噜小灶项目封面，左侧为猫粮包装正面渲染图，右侧为豆沙色原版标志，猫耳饭碗居中在上，「呼噜小灶」四字横排在下" },
      { slug: 'lumirose-atoll', name: 'LUMIROSE ATOLL 肤屿玫瑰', en: 'Skincare Packaging', type: '护肤系列包装设计', cover: '/assets/projects/lumirose-atoll/009.webp', alt: 'LUMIROSE ATOLL 肤屿玫瑰品牌介绍与品牌理念' },
      { slug: 'hanging-coffee', name: 'Emotional Hanging Coffee', en: '挂耳咖啡', type: '包装设计效果图', cover: "/previews/coffee-manual-v2/preview/01.webp", alt: "Emotional Hanging Coffee｜情绪可以被看见" },
      { slug: 'craft-beer', name: '巨喜 JU XI｜绵酿奇遇', en: 'JU XI · Craft Beer Series', type: '系列包装设计', cover: '/assets/project-covers/craft-beer/preview.webp', alt: '巨喜 JU XI｜绵酿奇遇，五种风味与羊咪角色系列新封面' },
      { slug: 'cloud-chanson', name: '云端香颂', en: 'Celestial Chantelle', type: '系列香氛包装设计', cover: "/assets/projects/cloud-chanson/preview/010.webp", alt: "云端香颂 · 品牌提案扉页" },
      { slug: 'monet-impressions', name: '莫奈印象', en: 'Lotus Dawn Essence', type: '植萃香薰系列包装设计', cover: '/assets/projects/monet-impressions/preview/001.webp', alt: '莫奈印象蓝绿睡莲肌理香薰系列包装' },
      { slug: 'orion-kit', name: '猎户星域集', en: 'ORION KIT COFFEE', type: '太空咖啡探索礼盒包装设计', cover: '/assets/projects/orion-kit/preview/001.webp', alt: '猎户星域集黑色咖啡礼盒与手提袋，青紫星轨与错位字标' }
    ]
  },
  branding: {
    number: '02', name: '品牌设计', en: 'Brand Identity', next: 'event-materials', nextName: '活动物料设计',
    intro: '从一个想法，到品牌登场。',
    evidence: ['品牌背景与设计目标', 'Logo 与视觉系统原稿', '品牌应用与过程资料'],
    application: '标志、色彩、字体、图形与真实应用触点',
    projects: [
      { slug: 'probiotic-lozenges', name: 'Probiotic Lozenges', en: 'Brand Identity', type: "苏打果味含片品牌视觉设计", cover: "/projects/probiotic-lozenges/identity/cover.webp", alt: "果味几何与双眼拼图" },
      { slug: 'miaoxing-tea', name: '喵星茶事', en: 'Tea Brand Identity', type: "猫主题茶饮品牌形象设计", cover: "/projects/miaoxing-tea/identity/cover.webp", alt: "猫店长的街角茶铺" },
      { slug: 'luminaere', name: 'LUMINAERE 雾光星眸', en: 'Brand Identity', type: '美瞳品牌视觉识别与应用设计', cover: '/projects/luminaere/identity/cover.webp', alt: '雾光星眸品牌主视觉，深蓝字标与粉紫光晕' },
      { slug: 'prismora', name: 'PRISMORA', en: 'Brand Identity', type: "香氛品牌设计与闻香体验", cover: "/projects/prismora/identity/cover.webp", alt: "月下睡莲与金色拱窗" },
      { slug: 'voyager-coffee', name: 'VOYAGER COFFEE ROASTERS', en: 'Brand Identity', type: "咖啡烘焙品牌识别与门店应用", cover: "/projects/voyager-coffee/identity/cover.webp", alt: "咖啡豆微距与黑白字标" }
    ]
  },
  'event-materials': {
    number: '03', name: '活动物料设计', en: 'Event Materials', next: 'illustration', nextName: '插画设计',
    intro: '让每个现场，都有高光。',
    evidence: ['活动背景与传播目标', '主视觉与各物料原稿', '现场照片与本人职责'],
    application: '海报、邀请物、指引、空间与数字传播物料',
    projects: [
      { slug: 'dongguan-women-tech', name: '东莞市妇联女科技工作者活动', en: 'Women in Science & Technology', type: '活动视觉与物料设计', cover: '/assets/project-covers/dongguan-women-tech/preview.webp', alt: '东莞市妇联女科技工作者活动设计方案封面' },
      { slug: 'houjie-three-down', name: '让非遗飞起来', en: 'Houjie Summer Community Practice', type: '厚街镇大学生三下乡活动视觉与物料设计', cover: '/assets/projects/houjie-three-down/preview/01.webp', alt: '让非遗飞起来活动设计方案封面' },
      { slug: 'songshanhu-qingma', name: '松山湖青马班', en: 'Event Visual Design', type: '活动视觉与物料设计', cover: '/assets/projects/songshanhu-qingma/001.webp', alt: '松山湖青马班活动视觉设计方案' },
      { slug: 'graduation-exhibition-space', name: '毕业展主题空间设计', en: 'Exhibition Design', type: '主题展览空间设计', cover: "/assets/projects/graduation-exhibition-space/boards/preview/cover-v2.webp", alt: "毕业展主题空间设计横版主视觉项目封面" }
    ]
  },
  illustration: {
    number: '04', name: '插画设计', en: 'Illustration', next: 'posters', nextName: '海报设计',
    intro: '把想象，画成一场展。',
    evidence: ['创作主题与用途', '草图与完整原稿', '系列及应用场景'],
    application: '完整插画、局部细节、不同媒介的应用',
    projectNote: '城市记忆、饮食文化与四季诗意，在插画中展开。',
    projects: [{ slug: 'heritage-food', name: '一味一传 · 非遗美食插画', en: 'A Taste of Heritage', type: '传统饮食文化插画系列', cover: '/assets/projects/heritage-food/cover.webp', alt: '南翔小笼制作场景，新工笔淡彩非遗美食插画' }, { slug: 'guanyi-blossoms', name: '莞邑花开｜东莞城市符号插画展', en: 'Illustration Exhibition', type: '插画与展览视觉设计', cover: '/assets/projects/guanyi-blossoms/001.webp', alt: '莞邑花开 东莞城市符号插画展展览设计方案封面' }, { slug: 'tianjingsha', name: '天净沙文创', en: 'Seasonal Illustration', type: '四季插画与诗词文创', cover: '/assets/projects/tianjingsha/001.webp', alt: '白朴天净沙系列诗词文创礼盒封面' }, { slug: 'wanjiang-bookmarks', name: '万江党校文创书签', en: 'Cultural Bookmarks', type: '插画与文创设计', cover: '/assets/projects/wanjiang-bookmarks/cover.webp', alt: '万江印象书签礼盒设计方案封面' },
      {"slug":"medical-health","name":"医疗与卫生","en":"Health & Care","type":"全民抗疫主题插画","cover":"/assets/projects/medical-health/preview/medical-poster.webp","alt":"全民抗疫主题海报，医护人物与放大的药板、试剂瓶和时钟组成蓝绿医疗场景"},
      {"slug":"new-energy-life","name":"新能源生活","en":"New Energy Living","type":"绿色能源主题插画与文创应用","cover":"/assets/projects/new-energy-life/preview/final.webp","alt":"新能源生活主题插画，以蓝绿色串联风机、光伏板、住宅、轨道交通与能源设备"},
      {"slug":"dongguan-impressions","name":"东莞印象","en":"Dongguan Impressions","type":"城市主题插画与文创应用","cover":"/assets/projects/dongguan-impressions/preview/final.webp","alt":"东莞城市主题插画，以橙粉与蓝紫串联现代楼宇、传统建筑、科研与生活人物"},
      {"slug":"toward-a-greener-future","name":"向绿而生","en":"Toward a Greener Future","type":"能源转型主题插画与场景应用","cover":"/assets/projects/toward-a-greener-future/preview/original-illustration.webp","alt":"向绿而生原创插画，蓝绿色卷曲带状结构连接工业设施、光伏板、植物与水中生命，粉色花朵点缀其间"}]
  },
  posters: {
    number: '05', name: '海报设计', en: 'Poster Design', next: 'ip-design', nextName: 'IP设计',
    intro: '一张画面，亮出灵感。',
    evidence: ['设计主题与传播目标', '高清海报原稿', '系列关系与应用照片'],
    application: '单张海报、系列编排、印刷与场景呈现',
    projects: [
      { slug: 'bike8-asian-championship', name: '2024 年 bike8 亚洲锦标赛', en: 'bike8 Asian Championship', type: '赛事海报设计', cover: '/assets/projects/bike8-asian-championship/preview/001.webp', alt: 'bike8 亚洲锦标赛横版海报，骑手沿彩色赛道入弯' },
      { slug: 'graduation-exhibition-posters', name: '文化产业管理毕业设计展', en: 'Graduation Design Exhibition', type: '展览海报与开幕式展板', cover: "/assets/projects/graduation-exhibition-posters/preview/001.webp", alt: "文化产业管理毕业设计展 · 竖排「美美与共　虚实相生」展题，龙舟、飞鸟和古塔环绕展讯" },
      { slug: 'lotus-in-bloom-posters', name: "菡萏吐秀", en: "Poster Variations", type: "同题海报方案", cover: '/assets/projects/lotus-in-bloom-posters/preview/001.webp', alt: "菡萏吐秀青绿版海报，黑色书法题字置于留白中央，琴与荷、书案和竹叶环绕四角。" },
      { slug: 'art-market-yiqu', name: "艺趣", en: "Market Poster", type: "文创市集海报", cover: '/assets/projects/art-market-yiqu/preview/001.webp', alt: "蓝色星空中，白色「艺趣」二字上下错落，右侧沿曲线竖排市集名称，左下列出活动时间和地点。" },
      { slug: 'womens-day-food-festival', name: "三八美食节", en: "Festival Posters", type: "美食节系列海报", cover: '/assets/projects/womens-day-food-festival/preview/001.webp', alt: "三八美食节活动海报，浅杏色底上排列粉色标题和糖果连饰，两侧的饮品、草莓与甜甜圈围住展讯。" },
      { slug: 'youth-graduation-season', name: "青春毕业季", en: "Graduation Poster", type: "毕业季海报", cover: '/assets/projects/youth-graduation-season/preview/001.webp', alt: "蓝天白云间写有「青春毕业季」，学士帽、沙漏和眼镜嵌进笔画，下方是人群抛起学士帽的剪影。" },
      { slug: 'arts-in-the-clouds', name: "艺从云集", en: "Market Poster", type: "文创市集海报", cover: '/assets/projects/arts-in-the-clouds/preview/001.webp', alt: "艺从云集市集海报，蓝色标题横跨粉色画面，飞机、热气球和左下方的悬浮街区围绕标题。" },
      { slug: 'centenary-art-poster', name: "奋斗百年添华彩　续写时代新征程", en: "Commemorative Poster", type: "纪念主题海报", cover: '/assets/projects/centenary-art-poster/preview/001.webp', alt: "两列红色题字沿左边展开，右侧的日轮、青山和长城向下延伸至华表与殿宇，右上标注1921与2021。" }
    ]
  }
};

cases['ip-design'] = {
  number: '06', name: 'IP设计', en: 'IP Design', next: 'packaging', nextName: '包装设计',
  intro: '让想象，拥有鲜活的个性。',
  evidence: ['角色构思与性格设定', '形象设计与延展体系', '角色故事与场景应用'],
  application: '角色形象、表情动作、延展物料与场景应用',
  projects: [
    { slug: 'xiaojuaner', name: '小卷耳 · 东莞街巷手记', en: 'Little Curl', type: '城市文化IP形象与文创设计', cover: '/assets/projects/xiaojuaner/preview/01.webp', alt: '小卷耳东莞街巷手记封面，蓝色折纸角色抱着采访本，红色纸角与纸飞机呼应' }
  ]
};

// BEGIN TONGXIN DREAM DIRECTORY
cases.branding.projects.push({"slug":"tongxin-dream","name":"童心筑梦","en":"Brand Identity","type":"儿童文创与亲子体验品牌视觉设计","cover":"/projects/tongxin-dream/identity/cover.webp","alt":"纸飞机与笑脸城堡"});
// END TONGXIN DREAM DIRECTORY

// BEGIN FUJIA BAYAREA DIRECTORY
cases.illustration.projects.push({"slug":"fujia-bayarea","name":"富甲湾区","en":"Fujia Bay Area","type":"粤港澳文旅桌游与整体视觉设计","tags":["原创插画","文创策划","桌游设计"],"cover":"/assets/projects/fujia-bayarea/preview/01.webp","alt":"富甲湾区设计手册 · 整套展示 · 富甲湾区"});
// END FUJIA BAYAREA DIRECTORY

// BEGIN HENGLI MOONCAKE DIRECTORY
cases.packaging.projects.push({"slug":"hengli-mooncake","name":"嫦娥“犇”月","en":"Hengli Mid-Autumn Gift Box","type":"横沥镇团委中秋月饼礼盒包装设计","cover":"/assets/projects/hengli-mooncake/preview/cover.webp","alt":"嫦娥“犇”月月饼礼盒原设计主画面，蓝色背景中完整呈现牛、圆月、月饼与花草插画。"});
// END HENGLI MOONCAKE DIRECTORY

// BEGIN COMPLETED PACKAGING PREVIEW DIRECTORY
[
  {
    "slug": "aetheria",
    "name": "Aetheria 栖云集",
    "en": "Aetheria",
    "type": "植萃无火香薰系列包装",
    "cover": "/previews/aetheria-v1/originals/cover-original.png",
    "alt": "Aetheria 栖云集 · 品牌视觉"
  },
  {
    "slug": "huajianyi-tea",
    "name": "花间逸 · 花茶三味",
    "en": "HUAJIANYI",
    "type": "三味花茶系列包装",
    "cover": "/previews/huajianyi-tea-v1/preview/1.webp",
    "alt": "花间逸 · 花茶三味"
  },
  {
    "slug": "juxi-poetry",
    "name": "巨喜 JU XI｜酿景成诗",
    "en": "Bottled Poetry",
    "type": "风味精酿啤酒包装设计",
    "cover": "/assets/project-covers/juxi-poetry/preview.webp",
    "alt": "巨喜 JU XI「酿景成诗」包装设计：巨喜 JU XI｜酿景成诗"
  },
  {
    "slug": "yunxi",
    "name": "晏纳 · 云隙",
    "en": "YUNXI",
    "type": "长白山天然矿泉水瓶型与礼盒设计",
    "cover": "/projects/yunxi/media/cover.webp",
    "alt": "云隙，晏纳长白山天然矿泉水的六瓣玻璃瓶与青玉色瓶底"
  }
].forEach(project => {
  if (!cases.packaging.projects.some(item => item.slug === project.slug)) cases.packaging.projects.push(project);
});
// END COMPLETED PACKAGING PREVIEW DIRECTORY
