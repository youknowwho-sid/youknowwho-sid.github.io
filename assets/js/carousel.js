// Project carousel: scroll-snap track with prev/next buttons and dots.
(function () {
	var root = document.querySelector('.carousel');
	if (!root) return;

	var track = root.querySelector('.carousel-track');
	var slides = Array.prototype.slice.call(track.querySelectorAll('.slide'));
	var prev = root.querySelector('[data-dir="-1"]');
	var next = root.querySelector('[data-dir="1"]');
	var dotsBox = root.querySelector('.carousel-dots');
	var dots = [];
	var ticking = false;

	function goTo(i) {
		i = Math.max(0, Math.min(slides.length - 1, i));
		track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft });
	}

	// Index of the slide whose left edge is closest to the current scroll position.
	function current() {
		var best = 0, bestDist = Infinity;
		slides.forEach(function (s, i) {
			var d = Math.abs(s.offsetLeft - slides[0].offsetLeft - track.scrollLeft);
			if (d < bestDist) { best = i; bestDist = d; }
		});
		return best;
	}

	function update() {
		ticking = false;
		var i = current();
		var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
		dots.forEach(function (d, n) {
			d.classList.toggle('active', n === (atEnd ? slides.length - 1 : i));
			d.setAttribute('aria-current', n === (atEnd ? slides.length - 1 : i) ? 'true' : 'false');
		});
		prev.disabled = track.scrollLeft <= 2;
		next.disabled = atEnd;
	}

	slides.forEach(function (s, i) {
		var b = document.createElement('button');
		b.type = 'button';
		b.className = 'carousel-dot';
		b.setAttribute('aria-label', 'Go to project ' + (i + 1) + ': ' + s.querySelector('h3').textContent);
		b.addEventListener('click', function () { goTo(i); });
		dotsBox.appendChild(b);
		dots.push(b);
	});

	prev.addEventListener('click', function () { goTo(current() - 1); });
	next.addEventListener('click', function () { goTo(current() + 1); });

	track.addEventListener('scroll', function () {
		if (!ticking) { ticking = true; requestAnimationFrame(update); }
	}, { passive: true });
	window.addEventListener('resize', update);

	// Arrow keys when the track has focus.
	track.addEventListener('keydown', function (e) {
		if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
		if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
	});

	update();
})();
