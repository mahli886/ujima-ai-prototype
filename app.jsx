document.getElementById("loanForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    occupation: document.getElementById("occupation").value,
    income: document.getElementById("income").value,
    amount: document.getElementById("amount").value
  };

  const res = await fetch("https://YOUR-N8N-URL/webhook/loan", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  const result = await res.json();

  document.getElementById("result").innerText =
    JSON.stringify(result, null, 2);
});