// Moves shows whose date has passed from Upcoming to Past shows.
(function () {
  var upcoming = document.querySelector('.shows-upcoming');
  var past = document.querySelector('.shows-past');
  if (!upcoming || !past) return;

  var now = new Date();
  var today = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map(function (n) { return String(n).padStart(2, '0'); }).join('-');
  function dateOf(li) { return li.querySelector('time').getAttribute('datetime'); }

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // Past shows are labelled "Dec 18, 2026" rather than "Fri · Dec 18".
  function relabel(li) {
    var parts = dateOf(li).split('-').map(Number);
    li.querySelector('time').textContent = MONTHS[parts[1] - 1] + ' ' + parts[2] + ', ' + parts[0];
  }

  Array.from(upcoming.children)
    .filter(function (li) { return dateOf(li) < today; })
    .sort(function (a, b) { return dateOf(a).localeCompare(dateOf(b)); })
    .forEach(function (li) { relabel(li); past.prepend(li); });

  if (!upcoming.children.length) upcoming.closest('.shows-upcoming-block').hidden = true;
})();
