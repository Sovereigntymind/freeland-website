/* The links and answers work without JS. A specific check can also be linked from a post. */
(function () {
  "use strict";
  var group = document.querySelector(".choices");
  if (!group) return;
  var items = Array.from(group.querySelectorAll("details"));
  var compact = window.matchMedia("(max-width: 740px)");
  function select(item, scroll) {
    items.forEach(function (entry) { entry.open = entry === item; });
    if (scroll) item.querySelector("summary").scrollIntoView({ block: "start" });
  }
  function fromHash() {
    var target = items.find(function (item) { return "#" + item.id === location.hash; });
    if (target) select(target, true);
    return Boolean(target);
  }
  if (!fromHash() && compact.matches) select(null, false);
  window.addEventListener("hashchange", fromHash);
  compact.addEventListener("change", function () {
    if (!compact.matches && !items.some(function (item) { return item.open; })) select(items[0], false);
  });
  items.forEach(function (item) {
    item.querySelector("summary").addEventListener("click", function (e) {
      e.preventDefault();
      if (compact.matches && item.open) item.open = false;
      else select(item, compact.matches);
    });
  });
})();
