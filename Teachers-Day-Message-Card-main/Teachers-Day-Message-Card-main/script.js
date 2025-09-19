// Floating Clouds logic
function createClouds() {
	const cloudsBg = document.querySelector('.clouds-bg');
	if (!cloudsBg) return;
	const cloudCount = 3 + Math.floor(Math.random() * 2); // 3-4 clouds
	for (let i = 0; i < cloudCount; i++) {
		const cloud = document.createElement('div');
		cloud.className = 'cloud';
		// Randomize size and position
		const size = 60 + Math.random() * 60;
		cloud.style.width = size + 'px';
		cloud.style.height = (size * (0.6 + Math.random() * 0.3)) + 'px';
		cloud.style.top = (10 + Math.random() * 40) + 'vh';
		cloud.style.left = (-120 - Math.random() * 200) + 'px';
		cloud.style.opacity = 0.32 + Math.random() * 0.18;
		cloud.style.animationDuration = (28 + Math.random() * 18) + 's';
		cloudsBg.appendChild(cloud);
	}
}

document.addEventListener('DOMContentLoaded', function() {
	createClouds();
});
// Kitsune Fox logic
function createKitsuneFox() {
	const fox = document.getElementById('kitsune-fox');
	if (!fox) return;
	fox.innerHTML = `
		<div class="fox-tail"></div>
		<div class="fox-body"></div>
		<div class="fox-head">
			<div class="fox-ear left"><div class="fox-ear-inner"></div></div>
			<div class="fox-ear right"><div class="fox-ear-inner"></div></div>
			<div class="fox-eye left"></div>
			<div class="fox-eye right"></div>
			<div class="fox-nose"></div>
		</div>
	`;
	fox.addEventListener('click', function moveFox() {
		// Move to a random position within the viewport
		const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
		const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
		const foxWidth = 60, foxHeight = 60;
		const minX = 0, minY = 0;
		const maxX = vw - foxWidth, maxY = vh - foxHeight;
		const newLeft = Math.floor(Math.random() * (maxX - minX + 1) + minX);
		const newTop = Math.floor(Math.random() * (maxY - minY + 1) + minY);
		fox.classList.add('moving');
		fox.style.left = newLeft + 'px';
		fox.style.top = newTop + 'px';
		setTimeout(() => {
			fox.classList.remove('moving');
		}, 800);
	});
}

document.addEventListener('DOMContentLoaded', function() {
	createKitsuneFox();
});
// Audio play/pause button logic
document.addEventListener("DOMContentLoaded", function() {
	const audio = document.getElementById("audio");
	const playButton = document.getElementById("playButton");
	if (audio && playButton) {
		playButton.addEventListener("click", function() {
			if (audio.paused) {
				audio.play();
				playButton.textContent = "Pause Audio";
			} else {
				audio.pause();
				playButton.textContent = "Play Audio";
			}
		});
	}
});
// Sakura Petal Animation
document.addEventListener('DOMContentLoaded', function() {
	// Create sakura container
	let sakuraContainer = document.createElement('div');
	sakuraContainer.className = 'sakura';
	document.body.appendChild(sakuraContainer);

	function randomBetween(a, b) {
		return a + Math.random() * (b - a);
	}

	function createPetal() {
		let petal = document.createElement('div');
		petal.className = 'sakura-petal';
		petal.style.left = randomBetween(0, 100) + 'vw';
		petal.style.animationDuration = randomBetween(6, 12) + 's';
		petal.style.opacity = randomBetween(0.6, 1);
		petal.style.transform = `rotateZ(${randomBetween(-30, 30)}deg)`;
		sakuraContainer.appendChild(petal);

		setTimeout(() => {
			petal.remove();
		}, 12000);
	}

	setInterval(createPetal, 400);
	// Optionally, create a few petals at start
	for (let i = 0; i < 10; i++) createPetal();
});
