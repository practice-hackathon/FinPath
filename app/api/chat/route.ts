import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();

  const msg = message.toLowerCase();

  let reply = "";

  if (msg.includes("invest")) {
    reply = "For beginners, a low-cost index fund like VTI or VOO is hard to beat. You get instant diversification, low fees (0.03%), and returns that beat most professional managers over time.";
  } else if (msg.includes("investment")) {
    reply = "For beginners, a low-cost index fund like VTI or VOO is hard to beat. You get instant diversification, low fees (0.03%), and returns that beat most professional managers over time. ";
  } else if (msg.includes("save")) {
    reply = "Use the 50/30/20 rule — save at least 20% of income. Open a high-yielding savings acccount (HYSA) at an online bank — rates are 4-5x higher than traditional banks. Then automate a transfer on payday so you can save before you can spend.";
  } else if (msg.includes("savings")) {
    reply = "Use the 50/30/20 rule — save at least 20% of income. Open a high-yielding savings acccount (HYSA) at an online bank — rates are 4-5x higher than traditional banks. Then automate a transfer on payday so you can save before you can spend.";
  } else if (msg.includes("debt")) {
    reply = "Pay high-interest debt first using the avalanche method. Prioritize high-interest debt (credit cards, 20%+ APR) above all else — it's the highest guaranteed 'return' available to you. Then build a $1,000 emergency fund before aggressively paying lower-rate debt.";
  } else if (msg.includes("how should I start saving money?")) {
    reply = "Start by tracking your expenses for one week, then cut unnecessary spending. A good starting point is saving at least 20% of your income consistently.";
  } else if (msg.includes("what is the best way to budget?")) {
    reply = "Use the 50/30/20 rule: 50% for needs, 30% for wants, and 20% for savings and investments.";
  } else if (msg.includes("how much should I save every month?")) {
    reply = "Aim to save at least 20% of your income. If that's difficult, start with 5-10% and gradually increase.";
  } else if (msg.includes("what is the 50/30/20 rule?")) {
    reply = "It's a budgeting method where 50% of income goes to needs, 30% to wants, and 20% to savings or investments.";
  } else if (msg.includes("how do I manage my expenses?")) {
    reply = "Start by building an emergency fund, then invest in simple options like index funds. Invest small amounts consistently.";
  } else if (msg.includes("index funds")) {
    reply = "Index funds are investments that track the overall market. They are low-cost, diversified, and ideal for beginners.";
  } else if (msg.includes("should I invest or save?")) {
    reply = "First build an emergency fund through saving, then start investing for long-term growth.";
  } else if (msg.includes("i got a $2000 bonus, what should I do?")) {
    reply = "A smart approach is: 50% save, 30% invest, and 20% spend. This balances growth and enjoyment.";
  } else if (msg.includes("i have no savings, where do I start?")) {
    reply = "Start by building a basic emergency fund. Save small amounts regularly and avoid unnecessary spending.";
  } else if (msg.includes("financial freedom")) {
    reply = "Financial freedom means having enough income or savings to cover your expenses without relying on a job.";
  } else if (msg.includes("how to become rich?")) {
    reply = "Focus on consistent saving, smart investing, and long-term discipline rather than quick gains.";
  } else {
    reply = "Focus on budgeting, saving consistently, and smart financial decisions.";
  }

  return NextResponse.json({ reply });
}