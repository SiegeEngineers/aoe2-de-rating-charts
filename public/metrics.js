// Actions are held here until the metrics script has loaded
window.metrics =
  window.metrics ||
  function () {
    (window.metrics.q = window.metrics.q || []).push(arguments);
  };

// Called whenever a chart updates. Counts each new selection of players once, but not which players
// they were, because people often look up themselves.
var lastSelection = "";
function recordComparison() {
  var query = new URLSearchParams(location.search);
  var selection = (query.get("team_one") || "") + "|" + (query.get("team_two") || "");
  if (selection !== "|" && selection !== lastSelection) {
    window.metrics("Compared players");
  }
  lastSelection = selection;
}
