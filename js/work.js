// Allgraphic — Work page category filter

document.addEventListener('DOMContentLoaded', function () {
  var filterBar = document.getElementById('filterBar');
  if (!filterBar) return;

  var buttons = Array.prototype.slice.call(filterBar.querySelectorAll('.filter-pill'));
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.bento-tile'));
  var emptyMsg = document.getElementById('filterEmpty');

  filterBar.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-pill');
    if (!btn) return;

    buttons.forEach(function (b) { b.classList.remove('is-active'); });
    btn.classList.add('is-active');

    var filter = btn.getAttribute('data-filter');
    var visibleCount = 0;

    tiles.forEach(function (tile) {
      var match = filter === 'all' || tile.getAttribute('data-category') === filter;
      tile.classList.toggle('is-hidden', !match);
      if (match) visibleCount++;
    });

    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
  });
});
