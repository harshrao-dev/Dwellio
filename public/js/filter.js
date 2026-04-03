const urlParams = new URLSearchParams(window.location.search);

let selected = {
  category: [],
  price: null,
  rating: null
};

if (urlParams.get("category")) {
  selected.category = urlParams.get("category").split(",");
}

if (urlParams.get("price")) {
  selected.price = urlParams.get("price");
}

if (urlParams.get("rating")) {
  selected.rating = urlParams.get("rating");
}

const buttons = document.querySelectorAll(".filter-btn");

buttons.forEach(btn => {
  const type = btn.dataset.type;
  const value = btn.dataset.value;

  if (type === "category" && selected.category.includes(value)) {
    btn.classList.add("active");
  }

  if (type === "price" && selected.price === value) {
    btn.classList.add("active");
  }

  if (type === "rating" && selected.rating === value) {
    btn.classList.add("active");
  }

  if (type === "all") {
    if (
      !selected.price &&
      !selected.rating &&
      selected.category.length === 0
    ) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  }
});

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    const value = btn.dataset.value;

    if (type === "all") {
      selected = { category: [], price: null, rating: null };

      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      window.location.href = "/listings";
      return;
    }

    if (type === "category") {
      if (selected.category.includes(value)) {
        selected.category = selected.category.filter(v => v !== value);
        btn.classList.remove("active");
      } else {
        selected.category.push(value);
        btn.classList.add("active");
      }
    }

    if (type === "price") {
      if (selected.price === value) {
        selected.price = null;
        btn.classList.remove("active");
      } else {
        selected.price = value;
        document.querySelectorAll('[data-type="price"]').forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      }
    }

    if (type === "rating") {
      if (selected.rating === value) {
        selected.rating = null;
        btn.classList.remove("active");
      } else {
        selected.rating = value;
        document.querySelectorAll('[data-type="rating"]').forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      }
    }

    updateURL();
  });
});

function updateURL() {
  let params = new URLSearchParams();

  if (selected.category.length > 0) {
    params.set("category", selected.category.join(","));
  }

  if (selected.price) {
    params.set("price", selected.price);
  }

  if (selected.rating) {
    params.set("rating", selected.rating);
  }

  window.location.href = "/listings?" + params.toString();
}