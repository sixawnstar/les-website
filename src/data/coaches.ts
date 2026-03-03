import type { Coach } from "@/types/domain";

export const coaches: Coach[] = [
  {
    id: "coach-li",
    slug: "li-laoshi-shaonian-tineng",
    name: "李教练",
    avatar: "/images/coaches/coach-li.jpg",
    bio: "国家二级运动员背景，拥有多年青少年体能训练经验，擅长将游戏化训练融入课程，帮助孩子在轻松愉快的氛围中提升体能与自信心。",
    years: 6,
    specialties: ["少儿体能", "协调性训练", "体态纠正"],
    serviceCities: ["上海市浦东新区", "上海市徐汇区", "上海市黄浦区"],
    certificates: ["国家二级运动员证书", "青少年体适能教练认证"],
    courseIds: ["kids-athletic-foundation"],
    rating: 4.9,
    reviews: [
      {
        id: "r1",
        userName: "家长 A",
        content: "孩子之前很抗拒运动，现在每周都主动问我们什么时候上课。",
        rating: 5,
      },
    ],
  },
  {
    id: "coach-zhang",
    slug: "zhang-laoshi-chengren-suxing",
    name: "张教练",
    avatar: "/images/coaches/coach-zhang.jpg",
    bio: "曾任职健身工作室主教练，专注成人塑形与功能性训练，擅长根据久坐人群与产后人群的身体情况进行个性化调整。",
    years: 8,
    specialties: ["减脂塑形", "功能性训练", "产后恢复"],
    serviceCities: ["上海市静安区", "上海市长宁区", "上海市普陀区"],
    certificates: ["国家职业资格健身教练认证", "功能性训练体系认证"],
    courseIds: ["adult-shaping-fat-loss"],
    rating: 4.8,
    reviews: [
      {
        id: "r2",
        userName: "学员 B",
        content: "在家上门训练三个月，体重下降的同时体态也好很多。",
        rating: 5,
      },
    ],
  },
  {
    id: "coach-wang",
    slug: "wang-laoshi-tuanti-yundong",
    name: "王教练",
    avatar: "/images/coaches/coach-wang.jpg",
    bio: "长期服务于企业团建与办公室运动项目，擅长带动团队氛围，让零基础的同事也能轻松参与并获得运动成就感。",
    years: 5,
    specialties: ["企业团体课程", "团队激励", "舒展与放松"],
    serviceCities: ["上海市陆家嘴", "上海市虹桥商务区"],
    certificates: ["团体健身教练认证"],
    courseIds: ["office-group-class"],
    rating: 4.7,
    reviews: [
      {
        id: "r3",
        userName: "企业 HR",
        content: "团队反馈课程很解压，氛围很好，作为员工福利项目很受欢迎。",
        rating: 5,
      },
    ],
  },
];

export function getCoachBySlug(slug: string): Coach | undefined {
  return coaches.find((coach) => coach.slug === slug);
}

