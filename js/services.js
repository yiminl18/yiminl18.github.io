(function () {
  function escapeHtml(s) {
    if (s == null || s === "") return "";
    var div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  async function load() {
    var list = document.getElementById("service-pc-list");
    if (!list) return;

    try {
      var res = await fetch("data/service.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(res.statusText);
      var items = await res.json();
      if (!Array.isArray(items)) throw new Error("Invalid data");

      list.innerHTML = "";

      items.forEach(function (row) {
        var li = document.createElement("li");
        var conf = escapeHtml(row.conference != null ? String(row.conference) : "");
        var roles = (row.roles || []).map(function (r) {
          return "<strong>" + escapeHtml(String(r.title || "")) + "</strong>" +
            (r.years ? " " + escapeHtml(String(r.years)) : "");
        });
        li.innerHTML = conf + (roles.length ? ": " + roles.join("; ") : "");
        list.appendChild(li);
      });
    } catch (e) {
      list.innerHTML =
        '<li><p class="placeholder-note">Could not load <code>data/service.json</code>.</p></li>';
    }
  }

  async function loadCourses() {
    var list = document.getElementById("courses-list");
    if (!list) return;

    try {
      var res = await fetch("data/courses.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(res.statusText);
      var items = await res.json();
      if (!Array.isArray(items)) throw new Error("Invalid data");

      list.innerHTML = "";
      items.forEach(function (row) {
        var li = document.createElement("li");
        var name = escapeHtml(row.title != null ? String(row.title) : "") +
          (row.code ? " (" + escapeHtml(String(row.code)) + ")" : "");
        var term = escapeHtml(row.term != null ? String(row.term) : "");
        li.innerHTML = name + (term ? ", " + term : "");
        list.appendChild(li);
      });
    } catch (e) {
      list.innerHTML =
        '<li><p class="placeholder-note">Could not load <code>data/courses.json</code>.</p></li>';
    }
  }

  function init() {
    load();
    loadCourses();
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
