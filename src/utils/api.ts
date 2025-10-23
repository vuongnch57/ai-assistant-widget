export const sendChat = async (message: string, pageSummary?: string) => {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, pageSummary }),
  });
  const data = await res.json();
  return data.reply as string;
};
