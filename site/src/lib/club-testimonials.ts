export type ClubTestimonial = {
  id: string;
  name: string;
  company: string;
  title: { zh: string; en: string };
  quote: { zh: string; en: string };
  context?: { zh: string; en: string };
};

// Reuse approved interviews; Zhang's founder title was confirmed by the user.
export const clubTestimonials: ClubTestimonial[] = [
  {
    id: "helen",
    name: "金贝 Helen",
    company: "IBG Global",
    title: { zh: "VP", en: "VP" },
    quote: {
      zh: "MindsLeap让我在这个AI瞬息万变的时代，不会焦虑被时代淘汰，因为它总是会传递最新的讯息给我们，驱动我不断地学习、接受这些新的讯息。第二点收获是在这里可以遇到各行各业、对科技和这个世界充满热情的优秀伙伴们。",
      en: "MindsLeap helps me avoid feeling anxious about being left behind in this rapidly changing AI era. It consistently brings us the latest information, motivating me to keep learning and take in new ideas. Another benefit is meeting outstanding people from different industries who are passionate about technology and the world.",
    },
  },
  {
    id: "chen",
    name: "陈瑜",
    company: "邦达测量科技有限公司",
    title: { zh: "CEO", en: "CEO" },
    quote: {
      zh: "我觉得最大的收获在于，我们接触到了不论是AI还是其他先进的前沿科技。它不在于炫技，而在于真正能够落地，解决我们实实在在的问题，创造更大的社会价值，服务更好的客户。",
      en: "I think the biggest benefit is that we are exposed to advanced, frontier technologies, whether AI or other fields. It is not about showing off technology, but about putting it into practice to solve real problems, create greater social value and serve customers better.",
    },
  },
  {
    id: "freya",
    name: "张晶晶 Freya",
    company: "木兰图创新咨询",
    title: { zh: "CEO", en: "CEO" },
    quote: {
      zh: "过去一年，我觉得在MindsLeap学习到了非常多，也得到了非常多的启发。它不仅仅是为各行各业的企业家带来AI原生知识，以及企业AI转型的赋能和助力，更重要的是，把商业生态里面不同类型的企业家、领军的专业服务者，还有前沿的思想领导者都聚集到了一起。我觉得它在创建一个非常棒、非常完整的生态。",
      en: "Over the past year, I have learned a great deal at MindsLeap and found a great deal of inspiration. It not only brings entrepreneurs from different industries knowledge about AI-native approaches and support for enterprise AI transformation. More importantly, it brings together different types of entrepreneurs, leading professional service providers and forward-looking thought leaders within the business ecosystem. I think it is creating a wonderful, comprehensive ecosystem.",
    },
  },
  {
    id: "he",
    name: "何青",
    company: "上海鼎大餐饮管理股份有限公司",
    title: { zh: "董事长", en: "Chairperson" },
    context: {
      zh: "分享其企业与MindsLeap团队的具体合作经历。",
      en: "Describing the company's specific collaboration with the MindsLeap team.",
    },
    quote: {
      zh: "从六月到现在也将近快半年了。在这半年里，我们从一个AI小白，往AI原生企业的方向发展。目前在餐饮行业里，我们已经在落地一些，比如智能排班、智能订货、智能的数据中台，还有剪辑、拍摄、视频、投放、复盘。其实我们都已经展开了合作跟落地。",
      en: "It has been almost half a year since June. During that time, we have moved from being beginners in AI toward becoming an AI-native enterprise. In the restaurant industry, we are already implementing areas such as intelligent scheduling, intelligent ordering and an intelligent data platform, as well as editing, filming, video, advertising delivery and performance reviews. We have begun collaborating and putting these into practice.",
    },
  },
  {
    id: "zhang",
    name: "张建华",
    company: "复其道管理咨询",
    title: { zh: "创始人", en: "Founder" },
    quote: {
      zh: "这是一个AI前沿的聚集地，它是很好的资源平台。从我们到硅谷去探访企业，和参加一些比较前沿的活动，得到了许多收获。从技术层面来讲，我们看到了硅谷AI实际发展的进程，也能比对国内的进展。对于我们这群在用AI的人来说，它是一个同频的地方。同频的人在一起，进步当然会更快。",
      en: "This is a gathering place at the forefront of AI and a very good resource platform. We have gained a great deal from visiting companies in Silicon Valley and taking part in frontier events. On the technology side, we saw the actual progress of AI in Silicon Valley and could compare it with developments in China. For those of us putting AI to work, it is a place to connect with like-minded people. When like-minded people come together, we naturally make progress faster.",
    },
  },
];
