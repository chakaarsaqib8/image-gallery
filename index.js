let page = 1;
    let currentFilter = "none";

    const cards = document.getElementById("cards");
    const loading = document.getElementById("loading");
    const pageText = document.getElementById("pageText");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const filterBtns = document.querySelectorAll(".filters button");

    filterBtns.forEach(btn => {
      btn.onclick = () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        applyFilter();
      };
    });

    function applyFilter() {
      document.querySelectorAll(".image-box img").forEach(img => {
        img.style.filter = currentFilter;
      });
    }

    async function getData() {
      cards.innerHTML = "";
      cards.appendChild(loading);
      loading.style.display = "block";

      const res = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=10`
      );
      const data = await res.json();

      loading.style.display = "none";

      data.forEach(elem => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
          <a href="${elem.url}" target="_blank">
            <div class="image-box">
              <img src="${elem.download_url}" />
            </div>
            <div class="author">${elem.author}</div>
          </a>
        `;

        cards.appendChild(card);
      });

      applyFilter();
      pageText.innerText = `Page ${page}`;
      prevBtn.disabled = page === 1;
    }

    prevBtn.onclick = () => {
      if (page > 1) {
        page--;
        getData();
      }
    };

    nextBtn.onclick = () => {
      page++;
      getData();
    };

    getData();