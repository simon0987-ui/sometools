import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const ai = process.env.GEMINI_API_KEY ? new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

// Predefined fallback routes if Gemini is unavailable
const fallbackRoutes: Record<string, any[]> = {
  "上海": [
    {
      routeName: "安福路「经典法式复古电影感路线」",
      theme: "法式复古",
      totalDistance: "2.8km",
      duration: "1.2小时",
      bestTime: "14:00 - 17:00",
      recommendationReason: "上海最具法式优雅与电影美学感的街区。错落有致的墨绿梧桐树影下，RAC Bar复古的半户外水泥吧台与海派洋房的红砖墙壁交织。配合午后的金色斜照，为你的主页瞬间注入醇厚、随性的巴黎画报级质感。",
      atmosphereTags: ["经典墨绿", "海派红砖", "电影感颗粒", "金色光影"],
      pois: [
        {
          id: "sh-1",
          name: "RAC Bar & Coffee",
          category: "法式复古小酒馆/咖啡车",
          address: "安福路322号号1幢",
          description: "复古半哑光墨绿色门面、工业感的水泥露天露台与铁艺高脚凳，浓郁法国街头既视感。",
          reason: "墨绿色与水泥灰形成的经典底色对皮肤和风衣有极好的衬托作用，是优雅法式穿搭的不二之选。",
          vibeTags: ["墨绿底色", "法式露台", "人群虚化"],
          bestPhotoSpot: "小院中央的墨绿色露天咖啡高脚凳",
          photoAngle: "使用大光圈中焦段，模特低头看咖啡杯或侧头，将高饱和的墨绿色作为背景中景，大光圈虚化行人和后景",
          photoTips: "下午2点半到4点半有树缝里斜射下来的光影，穿搭强力推荐大地色系（卡其、驼色）或黑白经典，完美契合主页格调。",
          copywriteKeywords: ["RAC墨绿", "梧桐光影", "今日OOTD", "法式复古美学"],
          lat: 31.2185,
          lng: 121.4395,
          simulatedUsers: [
            {
              uid: "user-sh-1",
              username: "林一 (Eli)",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
              bio: "主页审美博主 / 穿搭极简爱好者 / 收集莱卡街拍电影感。今日目标：95%出片率",
              interests: ["复古胶片", "法式穿搭", "冷萃咖啡", "街区设计"],
              matchingScore: 95,
              currentVibe: "正在RAC户外墨绿吧台前调光圈抓拍",
              lastActive: "3分钟前",
              greetMessage: "哈喽！你今天穿的也是驼色风衣吗？这家咖啡馆的墨绿吧台背景和你的衣服简直是绝配，妥妥的法式电影感，要不要顺手帮你拍几张？"
            },
            {
              uid: "user-sh-2",
              username: "小鱼 (Fiona)",
              avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
              bio: "独立时装设计师 / OOTD穿搭色系重度洁癖者。",
              interests: ["中古买手店", "卡开色系", "法式休闲", "街头摄影"],
              matchingScore: 88,
              currentVibe: "刚在RAC打包了一杯燕麦拿铁",
              lastActive: "刚刚",
              greetMessage: "嗨！安福路今天的光太绝了，如果你也想拍复古画报，这会儿在那个铁门旁，光刚好落在侧脸，出片率极高哦！"
            }
          ]
        },
        {
          id: "sh-2",
          name: "安福路话剧艺术中心 (DRAMA) 红砖墙",
          category: "戏剧艺术地标",
          address: "安福路288号",
          description: "经典、厚重的复古红砖外墙，搭配精致的不锈钢演出灯箱，街头戏剧张力强烈。",
          reason: "不锈钢金属的冷冽与复古红砖的暖调完美对比，能拍出戏剧般的强烈情绪张力与层次感。",
          vibeTags: ["红砖美学", "戏剧张力", "街头路过"],
          bestPhotoSpot: "话剧中心侧门海报不锈钢壁灯与红砖墙衔接处",
          photoAngle: "模特以略带动态的步伐向前，摄影师从马路侧面进行1/60s微慢速随性快门抓拍，拉满街拍走动感",
          photoTips: "下午3点到4点，顺光打在红砖墙上，色彩饱和度达到峰值，极易出情绪特写图。",
          copywriteKeywords: ["戏剧红砖", "街拍走动感", "剧场生活", "上海话剧中心"],
          lat: 31.2180,
          lng: 121.4402,
          simulatedUsers: [
            {
              uid: "user-sh-4",
              username: "阿哲 (Zack)",
              avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
              bio: "街头时尚摄影师 / 重度穿搭博主。常年在安福路捕捉先锋博主。",
              interests: ["街头扫街", "光影对冲", "咖啡品鉴", "独立摇滚"],
              matchingScore: 84,
              currentVibe: "在话剧中心门前的台阶上研究胶片机测光",
              lastActive: "15分钟前",
              greetMessage: "嗨！今天你这套法式叠穿质感满分，走在红砖墙前肯定特别抓眼。需要我用哈苏数码帮你抓拍一张经典的‘路过式’吗？"
            }
          ]
        },
        {
          id: "sh-1-3",
          name: "Sunflour (安福路经典手工面包房)",
          category: "经典法式咖啡烘焙",
          address: "安福路308号",
          description: "弥漫着法式阳光与黄油香气的落地玻璃窗，摆满经典的法棍与牛角包。",
          reason: "落地窗透光度高，原木色的面包托盘和面包架是法式居家复古胶片感的最强道具。",
          vibeTags: ["麦香光晕", "烘焙法式", "暖调复古"],
          bestPhotoSpot: "靠窗高脚木桌，透过挂有白色棉麻半帘的玻璃窗",
          photoAngle: "从窗外往里拍，对焦在模特咬着羊角面包的侧脸，让面包的焦黄色和暖色灯光充斥画面",
          photoTips: "上午十一点阳光直晒角度最适合玻璃反光，穿着米色棉麻，手里拿一本牛皮纸包皮书，法式休闲感拉满。",
          copywriteKeywords: ["Sunflour安福路", "法式牛角包", "午后慢食", "法式面包美学"],
          lat: 31.2182,
          lng: 121.4398,
          simulatedUsers: [
            {
              uid: "user-sh-sub-3",
              username: "莉莉 (Lily)",
              avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
              bio: "生活方式撰稿人 / 碳水爱好者 / 喜爱捕捉松弛一刻",
              interests: ["法式烘焙", "胶片日记", "复古家居"],
              matchingScore: 90,
              currentVibe: "正在Sunflour窗边品尝刚刚出炉的牛角面包",
              lastActive: "5分钟前",
              greetMessage: "嗨，朋友！这家烘焙房的原木落地窗简直是法式日常胶片的绝佳背景！一会我买完面包，顺便帮你在这个位子按一张吧？"
            }
          ]
        }
      ]
    },
    {
      routeName: "乌鲁木齐中路「极简冷淡现代视觉路线」",
      theme: "极简冷淡",
      totalDistance: "1.9km",
      duration: "1.0小时",
      bestTime: "10:00 - 13:00",
      recommendationReason: "高反差、强透视、充满张力的现代极简视觉路线。以清水混凝土、留白画廊 and 极简纸艺空间为背景，摒弃繁杂色彩，专为黑白或莫兰迪色系博主定制，成就极致高级的冷淡风主页排版。",
      atmosphereTags: ["几何线条", "冷调清水", "高反差留白", "高级感排版"],
      pois: [
        {
          id: "sh-3",
          name: "多云书院·戏剧店 纸艺旋转楼梯",
          category: "戏剧主题设计空间",
          address: "长乐路398号",
          description: "由黑白色调、折纸折线构成的视觉几何楼梯，极具雕塑感与空间深度。",
          reason: "强烈的透视线条与纯粹的黑白色彩，能完美勾勒出人体剪影与雕塑感十足的高级大片。",
          vibeTags: ["雕塑剪影", "黑白反差", "折纸建筑"],
          bestPhotoSpot: "旋转楼梯折返处的折叠白色曲面墙前",
          photoAngle: "镜头从下往上仰拍，把旋转楼梯错落的白色几何折线作前景框，模特在中央回眸",
          photoTips: "楼梯整体光影偏冷调沉静，曝光可降低0.5档以强调黑白色块的几何雕塑质感，适合银饰与纯黑白穿搭。",
          copywriteKeywords: ["多云楼梯", "极简黑白", "留白美学", "主页排版"],
          lat: 31.2195,
          lng: 121.4425,
          simulatedUsers: [
            {
              uid: "user-sh-3",
              username: "陈默 (Maurice)",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
              bio: "独立视觉总监 / 清水混凝土重度崇拜者 / 包豪斯信徒。",
              interests: ["极简线条", "包豪斯", "黑白建筑", "极简画廊"],
              matchingScore: 92,
              currentVibe: "正在多云书院旋转楼梯一角测算反光板效果",
              lastActive: "10分钟前",
              greetMessage: "你好。在旋转楼梯这里，降低对比并增加一点点青色调，就能拍出绝对高级的冷淡质感。想找人互相拍一张几何剪影吗？"
            }
          ]
        },
        {
          id: "sh-2-2",
          name: "M Stand咖啡 (水泥工业极简空间)",
          category: "极简工业感咖啡",
          address: "乌鲁木齐中路246号",
          description: "大面积灰色清水混凝土浇筑墙面、纯黑金属管道与硬朗折角不锈钢长凳，极致高冷硬朗。",
          reason: "大面积的工业灰与不锈钢金属质感，给黑白穿搭提供完全纯净的背景，极具北欧冷淡风。",
          vibeTags: ["工业灰冷", "不锈钢折角", "极简混凝土"],
          bestPhotoSpot: "纯灰水泥墙面下的不锈钢拐角露天座椅",
          photoAngle: "中焦段，采用低饱和色彩配置文件，模特手拿标志性黑咖啡纸杯，视线向下避开镜头",
          photoTips: "正午顶光时段在不锈钢凳上形成的强烈阴影最适合极简排版，穿着推荐西装或硬挺版型的深灰黑外套。",
          copywriteKeywords: ["MStand水泥", "极简灰度", "现代冷淡", "不锈钢摄影"],
          lat: 31.2190,
          lng: 121.4418,
          simulatedUsers: [
            {
              uid: "user-sh-sub-4",
              username: "安迪 (Andy)",
              avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
              bio: "黑白极简主义摄影师 / 包豪斯设计粉 / 咖啡日常主义者",
              interests: ["硬朗构图", "冷调清水", "极简黑白"],
              matchingScore: 89,
              currentVibe: "正在不锈钢高凳上修剪胶片作品",
              lastActive: "刚刚",
              greetMessage: "哈喽，这家M Stand的水泥质感和工业不锈钢太有质感了。在这个位置用冷色调拍出的OOTD堪称顶级北欧大片，需要我们互按一张不？"
            }
          ]
        },
        {
          id: "sh-2-3",
          name: "PLUSONE (混凝土几何艺术馆)",
          category: "现代几何画廊咖啡",
          address: "乌鲁木齐中路268号",
          description: "具有雕塑感的纯白水泥镂空门头、几何体快不规则叠加的艺术外立面。",
          reason: "纯白色多面几何建筑提供了天然的透视对比，能够拍出线条感极强的空间美学。",
          vibeTags: ["镂空几何", "纯白雕塑", "高反差框线"],
          bestPhotoSpot: "正门侧前方的巨型几何透视镂空圆拱前",
          photoAngle: "广角低角度，将纯白几何框景作为前景框住模特，模特在圆框中央，营造出极强的画廊现代感",
          photoTips: "下午3点到4点侧光刚好扫在白色水泥圆拱的一侧，形成一黑一白的阴影分界，高级高反差留白立现。",
          copywriteKeywords: ["PLUSONE画廊", "现代几何", "纯白极简", "空间高级感"],
          lat: 31.2192,
          lng: 121.4420,
          simulatedUsers: [
            {
              uid: "user-sh-sub-5",
              username: "阿森 (Sam)",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
              bio: "建筑学硕士 / 极简几何迷恋者 / 理性主义审美博主",
              interests: ["建筑透视", "几何留白", "高冷色调"],
              matchingScore: 87,
              currentVibe: "正在白色镂空拱门旁寻找最精准的透视角度",
              lastActive: "8分钟前",
              greetMessage: "你好！这个白色镂空拱门的线条绝佳，模特斜斜地靠在拱门阴影面，光影形成的几何分割比画廊展品还要高级，要不要我帮你拍一张试试？"
            }
          ]
        }
      ]
    },
    {
      routeName: "巨鹿路「多巴胺色彩拼接与趣味市集路线」",
      theme: "多米诺多巴胺",
      totalDistance: "2.2km",
      duration: "1.5小时",
      bestTime: "11:00 - 16:00",
      recommendationReason: "高饱和、撞色与明朗元气的多巴胺圣地。粉蓝、亮黄与亮橙的可爱复古涂鸦拼接，搭配独创趣味橱窗。让色彩和活力溢出屏幕，拯救单调的浅灰主页排版。",
      atmosphereTags: ["高饱和撞色", "橱窗奇遇", "趣味拼贴", "元气明快"],
      pois: [
        {
          id: "sh-4",
          name: "巨鹿路涂鸦创意街角",
          category: "潮流撞色艺术街区",
          address: "巨鹿路758号",
          description: "由年轻独立插画师合作绘制的超大面积撞色涂鸦墙，颜色饱满充满活力。",
          reason: "高饱和度的背景色自带动漫与童话色彩，非常适合色彩绚烂的多巴胺风格或马卡龙穿搭。",
          vibeTags: ["斑斓撞色", "元气背景", "动漫色调"],
          bestPhotoSpot: "粉色大丽花与克莱因蓝格子图案拼接的墙面正前方",
          photoAngle: "使用中焦平拍，模特手持色彩鲜明的配件（如亮黄滑板、汽水罐），面向镜头做出搞怪或欢快表情",
          photoTips: "正午至下午3点光线饱满，色彩还原度最准，可以通过调高对比度和暖色温来增强多巴胺活力。",
          copywriteKeywords: ["多巴胺街角", "巨鹿撞色", "高饱和穿搭", "元气满满"],
          lat: 31.2210,
          lng: 121.4450,
          simulatedUsers: [
            {
              uid: "user-sh-5",
              username: "泡泡 (BaoBao)",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
              bio: "多巴胺穿搭博主 / 插画师 / 糖果色系深度拥趸。",
              interests: ["多巴胺撞色", "趣味手作", "街头涂鸦", "胶片玩具"],
              matchingScore: 89,
              currentVibe: "正在撞色墙前手举橙色汽水瓶拍照",
              lastActive: "2分钟前",
              greetMessage: "嗨！今天你的多巴胺亮黄外套真的太抢眼了！和这一块粉蓝撞色墙刚好是互补色。我们交换设备拍一张多巴胺合照吧？"
            }
          ]
        },
        {
          id: "sh-3-2",
          name: "巨鹿路758号趣味创意橱窗",
          category: "元气马卡龙设计橱窗",
          address: "巨鹿路758号中庭1层",
          description: "亮黄色的外框，里面陈列着粉色波普艺术气球公仔，散发出无厘头的童真可爱。",
          reason: "高对比度的色彩组合与童真的设计，能最大程度激发元气满满的少女/少年感画面。",
          vibeTags: ["波普明黄", "马卡龙橱窗", "童趣活力"],
          bestPhotoSpot: "亮黄色正方形展示橱窗框正前方",
          photoAngle: "平视，广角，让模特把头微微塞进明黄镜框一侧，假装在和里面的粉红气球公仔互动，拉满趣味多巴胺氛围",
          photoTips: "下午2点的光线充足，黄蓝红等鲜明颜色对比度极高。建议穿着明黄或克莱因蓝的外套或帽子，形成绝妙撞色！",
          copywriteKeywords: ["巨鹿路橱窗", "波普艺术", "多巴胺撞色", "今日元气爆棚"],
          lat: 31.2212,
          lng: 121.4452,
          simulatedUsers: [
            {
              uid: "user-sh-sub-6",
              username: "甜甜 (Sweetie)",
              avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
              bio: "波普艺术插画师 / 潮玩收集癖 / 色彩治愈信徒",
              interests: ["多巴胺配色", "波普艺术", "可爱配饰"],
              matchingScore: 86,
              currentVibe: "正在黄色橱窗前给粉色手办调试最佳镜头特写",
              lastActive: "刚刚",
              greetMessage: "哈喽呀！你手里戴着的粉色针织手套和这个黄色橱窗也太搭了吧，简直是多巴胺天花板！不介意的话我用拍立得帮你和橱窗合照一张呀？"
            }
          ]
        },
        {
          id: "sh-3-3",
          name: "多巴胺复古手作市集",
          category: "潮流手作创意市集",
          address: "巨鹿路786号",
          description: "挂满了红、黄、绿三色条纹遮阳棚的复古露天市集，摆满了五颜六色的手作耳环、趣味捏捏乐与马卡龙色陶瓷杯。",
          reason: "密集的色彩拼接以及极富生活细节的小物件，能拍出极其富有生机和色彩律动的故事碎照。",
          vibeTags: ["五彩棚顶", "趣味手作", "生机色彩"],
          bestPhotoSpot: "红黄斑马线遮阳棚下，摆满彩色陶瓷杯的手作摊位旁",
          photoAngle: "中长焦，特写侧拍。模特微微俯身挑选五颜六色的手作耳环，镜头对焦在彩色陶瓷杯前景，模特微闭双眼带笑",
          photoTips: "市集五彩斑斓，背景极其丰富，穿着宜选用亮白或马卡龙单色（如纯亮白T恤配彩色包包），在缤纷色彩中独具亮眼活力。",
          copywriteKeywords: ["巨鹿路市集", "多巴胺美学", "复古手作市集", "彩色碎片"],
          lat: 31.2215,
          lng: 121.4458,
          simulatedUsers: [
            {
              uid: "user-sh-sub-7",
              username: "小叮当 (Ding)",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
              bio: "原创首饰设计师 / 马卡龙色重度患者 / 旅行手账博主",
              interests: ["手工捏捏", "市集穿搭", "斑斓陶瓷"],
              matchingScore: 85,
              currentVibe: "正在彩色陶瓷挂件摊位前挂手作耳环",
              lastActive: "12分钟前",
              greetMessage: "哈喽！你包包上挂着的那个彩色怪兽玩偶太有趣了，跟我们摊位上的手工彩色泥塑是绝配呢！要不要顺手帮你在这里拍张照留念？"
            }
          ]
        }
      ]
    }
  ],
  "北京": [
    {
      routeName: "前门朱家胡同「胡同暖调温情日系胶片路线」",
      theme: "日系轻复古",
      totalDistance: "3.2km",
      duration: "1.5小时",
      bestTime: "15:00 - 18:00",
      recommendationReason: "当老北京胡同的灰色屋瓦遇上日系暖调胶片。葱郁胡同植物在夕阳暖光中被勾勒出一层金黄轮廓，Berry Beans二楼露台斑驳的树影，能完美拍出治愈、温柔、情绪饱满的故事感画面。",
      atmosphereTags: ["暖调胶片", "原木老瓦", "温柔逆光", "故事感叙事"],
      pois: [
        {
          id: "bj-1",
          name: "Berry Beans (前门/朱家胡同) 屋顶露台",
          category: "老院子复古咖啡馆",
          address: "朱家胡同7号",
          description: "藏在百年青砖古老胡同里的四合院。踩着嘎吱作响的木楼梯上去，能近距离接触斑驳的古瓦屋檐。",
          reason: "大面积的灰色瓦片和斜斜的槐树枝丫在逆光下有极佳的日系空气感，自带温情复古的故事滤镜。",
          vibeTags: ["老院瓦片", "树影斑驳", "逆光暖晕"],
          bestPhotoSpot: "二楼紧靠斜瓦屋檐的靠背木质长椅",
          photoAngle: "中长焦段逆光拍摄，利用低角度斜阳拍出模特发丝上的光晕，背景是层层叠叠的胡同瓦片",
          photoTips: "下午3点到5点的夕阳是神迹时刻，穿燕麦色、纯白或棉麻材质的衣服能将日系温柔展现得淋漓尽致。",
          copywriteKeywords: ["屋顶咖啡", "胡同瓦片", "日系轻复古", "暖光逆光"],
          lat: 39.8972,
          lng: 116.3912,
          simulatedUsers: [
            {
              uid: "user-bj-1",
              username: "麦子 (Mindy)",
              avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
              bio: "日系生活美学主理人 / 插画师 / 手摇富士胶片爱好者。",
              interests: ["日系胶片", "四合院绿植", "温润手冲", "日常随笔"],
              matchingScore: 96,
              currentVibe: "正在Berry Beans屋顶二楼逆光处拿着富士胶卷机拍树影",
              lastActive: "1分钟前",
              greetMessage: "哈喽，下午好！屋顶瓦片上落着的碎光简直像极了是枝裕和的电影画风。你今天穿米黄色裙子和这个背景太搭了！要不要帮你按一张？"
            }
          ]
        },
        {
          id: "bj-2",
          name: "东四九条胡同 槐树老门前",
          category: "安静市井老街区",
          address: "东四九条",
          description: "布满槐树树荫、斑驳朱红大门与门口停靠着怀旧二八大杠自行车的市井老胡同。",
          reason: "朱红与树绿在略带灰调的青砖墙衬托下，有种质朴、温柔却深邃的海报级对称构图张力。",
          vibeTags: ["怀旧二八大杠", "爬山虎红门", "质朴日常"],
          bestPhotoSpot: "爬满茂密爬山虎的35号朱红木门前",
          photoAngle: "让模特斜靠在古旧红门旁，目光温柔地看镜头或低头避开，取景框左右对称，保留红门与爬山虎的均衡比例",
          photoTips: "尽量选择顺光斜射时段，突出大门红漆的斑驳质感与爬山虎的深绿反差，画面极富复古日系感。",
          copywriteKeywords: ["东四九条", "老红门爬山虎", "日式街角", "二八大杠自行车"],
          lat: 39.9320,
          lng: 116.4180,
          simulatedUsers: [
            {
              uid: "user-bj-2",
              username: "老宋 (Song)",
              avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200",
              bio: "胡同美学摄影师 / 黑白胶卷冲洗匠人。对胡同古瓦光线了如指掌。",
              interests: ["老北京底蕴", "胶片颗粒", "街区散步", "中式红墙"],
              matchingScore: 82,
              currentVibe: "在东四九条巷子口用双反相机等鸽子掠过",
              lastActive: "12分钟前",
              greetMessage: "嘿！朋友。逛着呢？前面35号大院的那道红木门可是个出片宝地，爬山虎和门框形成了完美的对称边框，去试试机位不？"
            }
          ]
        },
        {
          id: "bj-3-1",
          name: "铃木食堂 (杨梅竹斜街日系餐馆)",
          category: "暖调日式木质食堂",
          address: "杨梅竹斜街10号",
          description: "藏在四合院青砖下的古朴纯日式小食堂。深褐色实木门窗、古拙的陶罐陶碟，门前放着青翠的盆栽松树。",
          reason: "原木质感的推拉木门与青石台阶，在昏黄暖光下透露出极其深厚、治愈的日系居家感。",
          vibeTags: ["深褐原木", "暖光昏黄", "古旧陶器"],
          bestPhotoSpot: "食堂入口处的原木挂帘木拉门前",
          photoAngle: "平视中焦。模特双手握着暖茶杯站在木门一侧，门帘自然垂下，让斑驳的暖黄灯光洒在脸庞侧面",
          photoTips: "傍晚五点，当店内昏黄的煤油灯亮起而店外余晖未退，是绝佳冷暖对冲时刻。穿驼色或深灰毛衣极其治愈。",
          copywriteKeywords: ["铃木食堂杨梅竹", "日系治愈餐桌", "胡同深夜食堂", "木质温暖感"],
          lat: 39.8968,
          lng: 116.3905,
          simulatedUsers: [
            {
              uid: "user-bj-sub-4",
              username: "小琴 (Koto)",
              avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
              bio: "日系轻复古穿搭博主 / 美食摄影师 / 陶艺爱好者",
              interests: ["日式食堂", "原木胶片", "日常温情"],
              matchingScore: 88,
              currentVibe: "正在铃木食堂外拍摄门前盆栽在余晖下的剪影",
              lastActive: "2分钟前",
              greetMessage: "你好呀！这家小食堂的褐色木门简直是电影《海街日记》的完美翻版。你这套米色风衣靠在木门旁，简直是妥妥的日系治愈系女主，需要我帮你拍一张吗？"
            }
          ]
        }
      ]
    },
    {
      routeName: "三里屯「街头潮酷与工业反叛风路线」",
      theme: "街头潮酷",
      totalDistance: "2.5km",
      duration: "1.2小时",
      bestTime: "18:00 - 21:00",
      recommendationReason: "金属反射、赛博冷霓虹与反差黑灰大片。针对机能风、先锋街头或高街黑白色系的酷女孩 and 潮人博主。利用前卫幕墙与夜晚荧光招牌，打造极具视觉冲击和高级硬朗质感的主页九宫格。",
      atmosphereTags: ["赛博霓虹", "不锈钢镜面", "高街冷淡", "反光冲击"],
      pois: [
        {
          id: "bj-3",
          name: "三里屯太古里 北区金属反光外墙",
          category: "先锋科技几何外墙",
          address: "三里屯路11号太古里北区",
          description: "由大面积凹凸多面体不锈钢镜面构成的概念建筑，能够将霓虹与夜灯反射出诡异、闪耀的光轨。",
          reason: "高反射率的金属和夸张的立体斜角线条，能拍出极其高级的机能风和时装大牌感。",
          vibeTags: ["金属多面体", "不锈钢反射", "几何线条"],
          bestPhotoSpot: "北区概念中庭高大不锈钢镜面拐角下方",
          photoAngle: "超低角度广角仰拍，把模特放在画幅中心下部，利用金属外墙的棱角线条向中心聚拢，拍出修长酷飒身形",
          photoTips: "晚上7点后，商圈霓虹招牌亮起，金属折射出红蓝绿渐变冷光，建议穿着纯黑、皮革或机能服饰，出片率95%以上。",
          copywriteKeywords: ["三里屯潮酷", "镜面反射", "机能风OOTD", "先锋夜景"],
          lat: 39.9370,
          lng: 116.4550,
          simulatedUsers: [
            {
              uid: "user-bj-3",
              username: "雷欧 (Leo)",
              avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
              bio: "先锋街拍摄影师 / 赛博朋克爱好者 / 偏爱16-35mm超广角冲击力。今日目标：95%+出片",
              interests: ["机能穿搭", "赛博夜景", "广角街拍", "独立电子乐"],
              matchingScore: 86,
              currentVibe: "正在不锈钢镜面折射角调试闪光灯",
              lastActive: "4分钟前",
              greetMessage: "哟，朋友！今晚这身酷飒皮衣太顶了。靠在这面不锈钢多面墙旁，我用测面闪光灯给你按一张，冷冽机能感直接拉满，有兴趣创作一下不？"
            }
          ]
        },
        {
          id: "bj-2-2",
          name: "CADAAVRE (先锋高街金属店)",
          category: "先锋科技工业买手店",
          address: "三里屯路3.3大厦1层",
          description: "全银色不锈钢打造的太空金属空间，裸露的混凝土立柱上挂着银黑配色的金属饰物，高耸的亚克力发光货架散发极地白光。",
          reason: "纯粹的冰冷色调和硬朗不锈钢的反光板效应，对前卫黑白穿搭具有完美的视觉衬托作用。",
          vibeTags: ["不锈钢金属", "冰冷太空银", "几何不规则"],
          bestPhotoSpot: "店内尽头的不锈钢雕塑前，顶部的冷白排灯正好形成强烈的竖直逆光",
          photoAngle: "中焦平拍。模特手插皮衣口袋，微微侧身，面向镜头投射出冷酷不羁的眼神，亚克力强冷光作为侧缘逆光",
          photoTips: "店内亮度极高但反差极大，强烈建议调低照片饱和度，穿搭以纯黑高街皮衣、反光银项链为主，冷峻先锋感爆棚。",
          copywriteKeywords: ["CADAAVRE高街", "银色机能", "三里屯先锋买手", "不锈钢暗黑"],
          lat: 39.9365,
          lng: 116.4542,
          simulatedUsers: [
            {
              uid: "user-bj-sub-6",
              username: "迪安 (Dean)",
              avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
              bio: "独立高街品牌主理人 / 暗黑机能风死忠 / 莱卡M系机机迷",
              interests: ["暗黑穿搭", "不锈钢折射", "冷银色调"],
              matchingScore: 89,
              currentVibe: "正在店内不锈钢展架前调整冷白顶光照射角度",
              lastActive: "刚刚",
              greetMessage: "嗨！这儿的不锈钢太空银背景实在是高街暗黑风的梦幻舞台，你身上这套反光皮大衣简直是为这个场景量身定做的。我用莱卡帮你在金属雕塑前拍一组神图？"
            }
          ]
        },
        {
          id: "bj-2-3",
          name: "SODA Cafe & Bar",
          category: "科技感反射咖啡酒馆",
          address: "三里屯西区1号中庭",
          description: "墙壁和天花板均由弧面镜面不锈钢不规则拼接而成，地面采用深灰色环氧地坪，四周由冷蓝色的LED条形彩灯围合。",
          reason: "弧面金属形成的光线扭曲反射能够营造出赛博朋克电影《银翼杀手》般的诡谲、酷炫冷光夜影。",
          vibeTags: ["扭曲镜面", "科技冷蓝", "赛博夜景"],
          bestPhotoSpot: "靠墙的半圆形镜面不锈钢弧形包厢，头顶冷蓝光束垂直打下",
          photoAngle: "低角度平拍。将杯中的冰蓝色苏打气泡饮作为前景特写，模特靠在镜面钢壁上，面部被弯曲折射的霓虹光晕渲染",
          photoTips: "晚上8点之后，由于商圈霓虹灯带全开，不锈钢弧形墙面折射出的冷蓝和红紫渐变斑驳光晕效果达到顶峰。极为适合拍摄前卫酷飒特写。",
          copywriteKeywords: ["SODASober", "弧面不锈钢", "赛博光晕", "冷酷机能饮"],
          lat: 39.9360,
          lng: 116.4538,
          simulatedUsers: [
            {
              uid: "user-bj-sub-7",
              username: "妮娜 (Nina)",
              avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
              bio: "赛博朋克博主 / 赛博电音爱好者 / 银饰穿搭重度偏好者",
              interests: ["冷蓝霓虹", "赛博反射", "机能暗黑"],
              matchingScore: 84,
              currentVibe: "正手举散发幽幽冷蓝光的冰镇苏打杯在不锈钢弧面墙前自拍",
              lastActive: "10分钟前",
              greetMessage: "Hey! 这个店的弧面镜壁会把蓝色霓虹光晕折射成极其梦幻的液体感。你身上这套反光风衣贴在镜面壁上，拍出来的片子绝对是硬核赛博科幻级的，要不要过来一块玩？"
            }
          ]
        }
      ]
    }
  ]
};


// Handle route generation using Gemini 3.5-flash
app.post("/api/generate-route", async (req, res) => {
  const { style, rate, mood, distance, city = "上海" } = req.body;
  const activeStyle = style || mood || "法式复古";
  const activeRate = rate || distance || "85%";
  
  if (!activeStyle || !activeRate) {
    return res.status(400).json({ error: "Missing style or rate parameters" });
  }

  // If Gemini is not set up, or on error, fallback to mock data
  if (!ai) {
    console.log("Gemini API key not found. Using fallback mock routes.");
    const routes = fallbackRoutes[city] || fallbackRoutes["上海"];
    // Filter or adjust based on activeStyle
    const matched = routes.find(r => r.theme === activeStyle) || routes[0];
    return res.json(matched);
  }

  try {
    const prompt = `
      You are an expert fashion urban explorer, photography director, and professional city curator for Gen-Z / social media content creators.
      Create a highly customized, extremely aesthetic, and realistic photogenic urban walking route in the city of "${city}" based on:
      - Homepage / OOTD Aesthetic Style: "${activeStyle}" (e.g., '法式复古', '日系轻复古', '极简冷淡', '街头潮酷', '多米诺多巴胺')
      - Target Photogenic Rate & Gear Level: "${activeRate}" (e.g., '70% (随手街拍)', '85% (高能氛围神图)', '95%+ (极致大片机位)')
      
      Generate a realistic, immersive, highly-aesthetic urban route with exactly 3 to 4 distinct real POIs (Point of Interest) locations that exist in "${city}" and perfectly match this aesthetic style.
      
      Your response MUST be in valid JSON format.
      Use this JSON schema exactly:
      {
        "routeName": "A poetic, trendy, photo-centric route title (e.g. '安福路「经典法式复古出片路线」' or '前门与胡同的「日系温情胶片路线」')",
        "theme": "${activeStyle}",
        "totalDistance": "estimated walking distance, e.g. '2.8km'",
        "duration": "estimated time, e.g. '1.5小时'",
        "bestTime": "recommended golden hour time slot, e.g. '15:30 - 17:30'",
        "recommendationReason": "A beautifully written, evocative 2-3 sentence paragraph explaining why this route matches the chosen OOTD style and guarantees the target photogenic success rate.",
        "atmosphereTags": ["4-5 trendy style/photo tags, e.g. '暖调胶片', '法式复古', '机位拉满', '光影对冲'"],
        "pois": [
          {
            "id": "unique-id-1",
            "name": "Name of real aesthetic, highly photogenic store/spot in the city",
            "category": "e.g., '网红咖啡馆', '几何楼梯', '工业风买手店'",
            "address": "Real street address in the city",
            "description": "Short, trendy, photo-focused description of the spot",
            "reason": "Why this specific spot has a superb background and matches the OOTD style",
            "vibeTags": ["3 short photography vibe tags"],
            "bestPhotoSpot": "The absolute best golden spot/frame to take a photo inside or near this POI",
            "photoAngle": "Camera angle, focal length, and posture advice (e.g. '用大光圈中焦段，模特靠在墨绿色高脚凳上侧脸看镜头')",
            "photoTips": "Detailed pro-photography tip about lighting, clothing color combination (e.g. '下午3点半有斜射光线穿透梧桐叶，建议穿米白色或浅色风衣，背景能形成极佳冷暖对比')",
            "copywriteKeywords": ["3-4 cool vocabulary words/hashtags for social media posting, e.g. '法式穿搭', '每日OOTD', '上海扫街'"],
            "lat": 31.2185,
            "lng": 121.4395,
            "simulatedUsers": [
              {
                "uid": "user-unique-id",
                "username": "A young fashion creator/influencer name (e.g., '麦子 (Mindy)')",
                "avatar": "An Unsplash portrait photo URL (e.g. https://images.unsplash.com/photo-... with format/fit/q=80/w=200)",
                "bio": "Trendy bio emphasizing their OOTD style, camera preference, and lifestyle",
                "interests": ["3-4 cool photo/style interests, e.g. '胶片人像', '法式穿搭'"],
                "matchingScore": 85,
                "currentVibe": "What they are currently doing at this spot (e.g. '正在墨绿吧台旁用莱卡相机拍摄特写')",
                "lastActive": "2分钟前",
                "greetMessage": "嗨！你也觉得这家咖啡馆的墨绿吧台特别好搭衣服吗？一会要不要帮你按一张？"
              }
            ]
          }
        ]
      }
      
      CRITICAL REQUIREMENTS:
      - The response MUST strictly follow the JSON structure. Do not return markdown tags outside of the JSON block if possible, or return a pure JSON string.
      - The POIs and addresses MUST be real places in "${city}" that are highly photogenic, extremely popular on lifestyle sharing apps (like RED/小红书), and match the OOTD style.
      - Each POI MUST include exactly 2 active fashion-conscious simulated users (influencers/creators) with realistic Unsplash avatars, bios, and specific icebreakers regarding camera angles, lighting, or outfit advice.
      - All text must be in Chinese, written in a stylish, trendy, professional lifestyle/photography curator tone.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are a professional urban photography curator and lifestyle influencer who speaks fluent, trendy Chinese.",
        temperature: 1.0,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    const cleanedText = text.trim();
    const routeData = JSON.parse(cleanedText);
    return res.json(routeData);

  } catch (error) {
    console.error("Error generating route via Gemini:", error);
    // Return appropriate fallback based on request
    const routes = fallbackRoutes[city] || fallbackRoutes["上海"];
    const matched = routes.find(r => r.theme === activeStyle) || routes[0];
    return res.json(matched);
  }
});

// Serve static assets in production, otherwise mount Vite in development
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
