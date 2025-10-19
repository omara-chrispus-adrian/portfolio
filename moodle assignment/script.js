
// Show/hide scroll-to-top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', function() {
	if (window.scrollY > 200) {
		scrollTopBtn.style.display = 'block';
	} else {
		scrollTopBtn.style.display = 'none';
	}
});

scrollTopBtn.addEventListener('click', function() {
	window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Navbar color change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function() {
	if (window.scrollY > 50) {
		navbar.classList.add('shadow');
	} else {
		navbar.classList.remove('shadow');
	}
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function(e) {
		e.preventDefault();
		document.querySelector(this.getAttribute('href')).scrollIntoView({
			behavior: 'smooth'
		});
	});
});
