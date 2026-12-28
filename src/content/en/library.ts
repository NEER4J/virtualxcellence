import type { Library, Role } from "@/components/site/lab/search";

const everyone: Role[] = ["employee", "manager", "finance"];

/**
 * Sample policy library of a fictional company, for the question box and the knowledge search.
 * Every example question has to find an answer for a manager, and the first one none for an employee: it shows that permissions work.
 */
export const library: Library = {
  examples: ["How do salary increases work?", "What is the hotel limit?", "I lost my laptop"],
  passages: [
    { id: "1", source: "Travel policy", section: "2.1 Flights", roles: everyone, text: "Book economy class for flights under six hours. Premium economy is allowed on longer flights with your manager's approval." },
    { id: "2", source: "Travel policy", section: "3.2 Hotels", roles: everyone, text: "The hotel limit is 220 dollars per night in major cities and 160 dollars elsewhere. Breakfast can be claimed if it isn't included in the room rate." },
    { id: "3", source: "Travel policy", section: "4.1 Expense claims", roles: everyone, text: "Submit expense claims within 30 days of the trip and attach a receipt for anything above 25 dollars. Late claims need a written explanation." },
    { id: "4", source: "Leave policy", section: "1.3 Annual leave", roles: everyone, text: "Full-time staff receive 20 days of annual leave. Up to five unused days carry over and expire at the end of March." },
    { id: "5", source: "Leave policy", section: "2.2 Parental leave", roles: everyone, text: "Parental leave can be taken in up to three blocks during the first 18 months. Tell HR at least eight weeks before the first block." },
    { id: "6", source: "Security standard", section: "5.1 Lost devices", roles: everyone, text: "Report a lost or stolen laptop or phone to the service desk within one hour. The security team will lock and wipe the device remotely." },
    { id: "7", source: "Security standard", section: "3.4 Passwords", roles: everyone, text: "Use the company password manager and multi-factor authentication for every account. Never share a password by email or chat." },
    { id: "8", source: "Manager handbook", section: "6.2 Salary reviews", roles: ["manager", "finance"], text: "Salary reviews take place in April. Managers may recommend an increase of up to four percent; anything higher needs director approval." },
    { id: "9", source: "Manager handbook", section: "7.1 Hiring", roles: ["manager"], text: "A new hire needs an approved headcount request and two interviewers. Offers go out only after HR has confirmed the salary band." },
    { id: "10", source: "Finance manual", section: "2.5 Payment approval", roles: ["finance"], text: "Supplier payments above 50,000 dollars need two approvers from finance. Bank detail changes must be confirmed by phone using a number already on file." },
    { id: "11", source: "Finance manual", section: "4.3 Month end", roles: ["finance"], text: "Close the ledger by the fourth working day of the month. Post accruals above 5,000 dollars with supporting documents." },
  ],
};
