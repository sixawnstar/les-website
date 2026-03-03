import type { Course } from "@/types/domain";

export const courses: Course[] = [
  {
    id: "kids-athletic-foundation",
    slug: "shaonian-tineng-jichu",
    title: "少儿体能基础上门课",
    shortDescription:
      "针对 4-12 岁儿童的协调性、平衡能力与基础力量训练，上门到家更安心。",
    content:
      "课程围绕少儿体能发展关键期设计，结合跳跃、爬行、投掷等多种趣味动作，提升孩子的协调性、反应力与自信心。教练会根据孩子当前体能水平定制训练内容，避免超负荷与运动损伤，让孩子在游戏中爱上运动。",
    level: "入门",
    duration: "60 分钟/节",
    priceFrom: 320,
    priceTo: 420,
    tags: ["少儿体能", "上门课程", "家庭场景"],
    suitableFor: [
      "4-12 岁需要提升体能与协调性的儿童",
      "缺乏户外运动空间的城市家庭",
      "希望通过运动改善专注力与体态的孩子",
    ],
    serviceArea: ["上海市核心城区", "具体区域可咨询客服"],
    thumbnail: "/images/courses/kids-athletic.jpg",
    faqs: [
      {
        question: "家里空间不大也可以上课吗？",
        answer:
          "可以。教练会根据家庭空间情况调整训练内容，一般 6-8 平方米的可活动空间即可完成基础课程。",
      },
      {
        question: "一节课可以同时带两个孩子吗？",
        answer:
          "可以支持 1-2 名儿童同上，具体价格会根据人数略有调整，可在预约时备注实际情况。",
      },
    ],
  },
  {
    id: "adult-shaping-fat-loss",
    slug: "chengren-suxing-jianzhi",
    title: "成人塑形减脂上门课",
    shortDescription:
      "适合上班族与产后人群的力量+心肺综合训练，在家也能科学减脂与塑形。",
    content:
      "课程通过自重训练、弹力带、小哑铃等器械，配合间歇心肺训练，帮助学员安全提升基础代谢与肌肉含量。教练会根据腰椎、膝关节等情况进行动作筛选与保护，强调长期可持续的训练与饮食建议。",
    level: "进阶",
    duration: "75 分钟/节",
    priceFrom: 360,
    priceTo: 480,
    tags: ["减脂塑形", "上门私教", "成人课程"],
    suitableFor: [
      "长期久坐的都市上班族",
      "产后希望恢复体态与体重的人群",
      "不方便去健身房，但希望系统训练的学员",
    ],
    serviceArea: ["上海市内环-外环", "部分城市写字楼亦可上门"],
    thumbnail: "/images/courses/adult-fat-loss.jpg",
    faqs: [
      {
        question: "需要准备哪些器械？",
        answer:
          "若家中暂无器械，教练可携带基础训练工具上门，如弹力带、跳绳等。后续也会给出适合在家的器械采购建议。",
      },
      {
        question: "多久能看到效果？",
        answer:
          "一般建议每周 2-3 次课程，配合日常饮食管理，4-8 周即可在体重、围度与体态上看到明显变化，具体取决于个人基础与执行情况。",
      },
    ],
  },
  {
    id: "office-group-class",
    slug: "bangongshi-tuanti-yundong",
    title: "办公室小团体运动课",
    shortDescription:
      "适合企业与团队的上门团体课程，可在会议室或活动区开展，提升团队活力。",
    content:
      "课程形式灵活，可根据企业需求设计为减压舒展、活力体能、基础力量或混合课程。教练会充分考虑办公环境与员工体能差异，确保课程过程安全、有趣且易于参与。",
    level: "入门",
    duration: "45-60 分钟/节",
    priceFrom: 680,
    priceTo: 980,
    tags: ["企业团建", "办公室运动", "团体课程"],
    suitableFor: [
      "关注员工健康与团队氛围的企业",
      "缺乏长期运动习惯的白领团队",
      "希望在办公时间外短时间高效活动的团队",
    ],
    serviceArea: ["上海市主要商务区", "其他城市可定制沟通"],
    thumbnail: "/images/courses/office-group.jpg",
    faqs: [
      {
        question: "上课前需要准备什么？",
        answer:
          "企业需要提供相对开阔、安全的上课空间（如会议室、活动区），并提前告知参与人数与大致体能水平。",
      },
      {
        question: "是否可以开具发票？",
        answer:
          "可以，根据企业需求提供正规服务发票，具体税点与抬头信息可在商务对接时确认。",
      },
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return courses.find((course) => course.slug === slug);
}

