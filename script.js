const data = {
  margarita: {
    title: "Margarita — Health",
    content: `
      <p><strong>Bartender says:</strong><br>
      Too much or too little ruins it, balance makes it alive.</p>
    `
  },
  oldfashioned: {
    title: "Old Fashioned — Relationships",
    content: `
      <p><strong>Bartender says:</strong><br>
      The strongest relationships are simple but never careless.</p>
    `
  },
  negroni: {
    title: "Negroni — Work",
    content: `
      <p><strong>Bartender says:</strong><br>
      Good work challenges you before it rewards you.</p>
    `
  },
  highball: {
    title: "Whiskey Highball — Stability",
    content: `
      <p><strong>Bartender says:</strong><br>
      Not exciting but nothing stands without it.</p>
    `
  },
  mojito: {
    title: "Mojito — Growth",
    content: `
      <p><strong>Bartender says:</strong><br>
      Growth keeps life fresh.</p>
    `
  },
  gintonic: {
    title: "Gin & Tonic — Freedom",
    content: `
      <p><strong>Bartender says:</strong><br>
      Freedom should feel light, not heavy.</p>
    `
  },
  espresso: {
    title: "Espresso Martini — Meaning",
    content: `
      <p><strong>Bartender says:</strong><br>
      Purpose keeps you awake.</p>
    `
  }
};

const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");
const close = document.getElementById("close");

document.querySelectorAll(".card button").forEach(btn => {
  btn.addEventListener("click", e => {
    const id = e.target.parentElement.dataset.id;
    body.innerHTML = `<h2>${data[id].title}</h2>${data[id].content}`;
    modal.classList.add("show");
  });
});

close.onclick = () => modal.classList.remove("show");
modal.onclick = e => {
  if (e.target === modal) modal.classList.remove("show");
};
