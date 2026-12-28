import type { Library } from "@/components/site/lab/search";
import { library as main } from "../en/library";
import { at } from "./change";

/** The policy library of the fictional company, with rupees and leave rules an Indian employee would recognise. */
export const library: Library = {
  ...main,
  passages: at(main.passages, {
    0: (x) => ({ ...x, text: "Book economy class for domestic flights and for international flights under six hours. Premium economy is allowed on longer flights with your manager's approval." }),
    1: (x) => ({ ...x, text: "The hotel limit is ₹7,500 a night in metro cities and ₹4,500 elsewhere, before GST. Breakfast can be claimed if it isn't included in the room rate." }),
    2: (x) => ({ ...x, text: "Submit expense claims within 30 days of the trip and attach a bill for anything above ₹500. Late claims need a written explanation." }),
    3: (x) => ({ ...x, text: "Full-time staff receive 18 days of annual leave, besides public holidays. Up to five unused days carry over and expire at the end of June." }),
    4: (x) => ({ ...x, text: "Maternity leave is 26 weeks for the first two children, and fathers receive 15 days. Tell HR at least eight weeks before the leave starts." }),
    9: (x) => ({ ...x, text: "Supplier payments above ₹20 lakh need two approvers from finance. Bank detail changes must be confirmed by phone using a number already on file." }),
    10: (x) => ({ ...x, text: "Close the ledger by the fourth working day of the month. Post accruals above ₹1 lakh with supporting documents, and deposit TDS by the 7th." }),
  }),
};
