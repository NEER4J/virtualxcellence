import type { ScoreSpec } from "../landing/types";

/** Results boards for the solution pages. Same order as `measures`. Units that would have to agree with the number (minutes, days, hours) are in the label. */
export const solutionBoards: Record<string, { scores: ScoreSpec[] }> = {
  "ai-automation": {
    scores: [{ label: "زمن إنجاز المعاملة بالدقائق", before: 12, after: 4 }, { label: "نسبة المعاملات التي تحتاج إلى موظف", before: 100, after: 28, suffix: "%" }, { label: "دقة الإجابات على مجموعة اختبار متفق عليها", before: 71, after: 96, suffix: "%" }, { label: "تكلفة المعاملة الواحدة", before: 31, after: 11, suffix: " ر.س" }],
  },
  "digital-engineering-cloud": {
    scores: [{ label: "المدة من الطلب إلى الإصدار بالأيام", before: 42, after: 9 }, { label: "الإصدارات الفاشلة", before: 18, after: 3, suffix: "%" }, { label: "التكلفة الشهرية للبنية التحتية", before: 158, after: 98, suffix: " ألف ر.س" }, { label: "العيوب المكتشفة بعد الإصدار", before: 31, after: 8 }],
  },
  "cybersecurity-resilience": {
    scores: [{ label: "الملاحظات عالية الخطورة المفتوحة", before: 24, after: 5 }, { label: "زمن الكشف والاحتواء بالساعات", before: 38, after: 2 }, { label: "زمن التعافي في التمارين بالساعات", before: 26, after: 4 }, { label: "الضوابط ذات الأدلة المحدّثة", before: 41, after: 92, suffix: "%" }],
  },
  "advisory-managed-services": {
    scores: [{ label: "المنجز من مراحل خارطة الطريق", before: 45, after: 90, suffix: "%" }, { label: "الفارق بين الميزانية والتوقعات", before: 22, after: 4, suffix: "%" }, { label: "مستويات الخدمة المحققة", before: 76, after: 95, suffix: "%" }, { label: "تكلفة الطلب الواحد", before: 43, after: 23, suffix: " ر.س" }],
  },
};
