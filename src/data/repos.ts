/** My own repositories, ordered by importance. */
export type Kind = "Flagship" | "Apps" | "Practice";
export const repos: { name: string; repo: string; kind: Kind; lang: string; brief: [string, string] }[] = [
  { name: "Shelfora", repo: "Shelfora", kind: "Flagship", lang: "TypeScript", brief: ["Turns a store's CCTV into live shelf inventory.", "YOLO11 counts products and ranks what to refill."] },
  { name: "JeevanSetu", repo: "Jeevan-Setu", kind: "Flagship", lang: "TypeScript", brief: ["Turns an emergency report into a hospital handover.", "Prototype with simulated hospitals, in English and Hindi."] },
  { name: "PunarPay", repo: "PunarPay", kind: "Flagship", lang: "HTML", brief: ["Decides how to recover a failed payment, or not to.", "Policy guardrails run before any action."] },
  { name: "Khata", repo: "Khata", kind: "Flagship", lang: "JavaScript", brief: ["Expense tracker that shows students where money goes.", "No sign-up; data stays in the browser."] },
  { name: "CareerAI", repo: "CareerAI", kind: "Flagship", lang: "TypeScript", brief: ["Reads a resume and finds skills, gaps and a roadmap.", "Next.js, FastAPI, Supabase and Gemini."] },
  { name: "Netflix Dashboard", repo: "Netflix-streaming-dashboard", kind: "Apps", lang: "JavaScript", brief: ["A streaming-dashboard clone in React.", "The intro sound is synthesised in code."] },
  { name: "Campusly", repo: "Campusly", kind: "Apps", lang: "HTML", brief: ["One place for campus events, clubs and workshops.", "Registration with QR-based tickets."] },
  { name: "AnaajSaathi", repo: "AnaajSaathi", kind: "Apps", lang: "Planning", brief: ["Ration distribution with QR verification and live queues.", "Feature set and roadmap written; code comes next."] },
  { name: "Portfolio", repo: "Portfolio", kind: "Apps", lang: "TypeScript", brief: ["The site you are reading.", "Next.js, Tailwind CSS and Motion."] },
  { name: "LeetCode Solutions", repo: "Leetcode_Solutions", kind: "Practice", lang: "C", brief: ["My DSA solutions in C, organised by topic.", "A public log of steady practice."] },
  { name: "AI-Nurse", repo: "AI-Nurse", kind: "Practice", lang: "Python", brief: ["A Streamlit symptom checker for a few diseases.", "Anything unknown: please consult a doctor."] },
  { name: "Guess The Number", repo: "Guess-The-Number", kind: "Practice", lang: "Python", brief: ["Guess the number in as few tries as you can.", "An early exercise in loops and input."] },
  { name: "Guess Fi Fun", repo: "Guess_Fi_Fun-", kind: "Practice", lang: "Python", brief: ["A small guessing game.", "One of my first Python builds."] },
  { name: "Hydro Viper Blitz", repo: "Hydro_Viper_Blitz_Fun-", kind: "Practice", lang: "Python", brief: ["The snake, water, gun game.", "Play against the computer in the terminal."] },
  { name: "To-Do List", repo: "To-Do-List", kind: "Practice", lang: "Python", brief: ["A command-line task list.", "My first go at keeping state between turns."] },
  { name: "India State Capitals", repo: "India-state-capital", kind: "Practice", lang: "Python", brief: ["A quiz on Indian states and capitals.", "Practice with dictionaries."] },
  { name: "Calculator", repo: "Calculator", kind: "Practice", lang: "Python", brief: ["A command-line calculator.", "Works on several numbers at once."] },
  { name: "GitHub Profile", repo: "nancy-verma780", kind: "Practice", lang: "Markdown", brief: ["My GitHub introduction page.", "Links to every coding profile."] },
];
