type StarEvent = { name: string; starred: string };

fetch("events.json")
  .then((response) => response.json())
  .then((events: StarEvent[]) => {
    const list = document.querySelector("#starred");
    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list!.appendChild(item);
    });
  });
