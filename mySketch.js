// For the #WCCChallenge, theme: "greenhouse."
// I had two very different ideas this week...
// Please feel free to exclude either from the stream!

const detail = 120;
let proportion = 1.0;
let zoom;
let rseed = 100;

function setup() {
	const lim = min(windowHeight, windowWidth);
	createCanvas(lim * 0.9, lim * 0.9, WEBGL);
	slider = createSlider(0.2, 1.1, 1.1, 0.01);
	slider.position(windowWidth / 2 - height / 2, height / 80);
	slider.style('width', height + 'px');
	slider.style('opacity', 0.25);
	strokeCap('square');
	zoom = height / 600;
}

function draw() {
	randomSeed(rseed);
	orbitControl(1, 1, -1);
	rotateX(-PI / 6);
	rotateZ(PI / 12);
	scale(zoom);
	background('ivory');

	// flesh & skin
	push();
	strokeWeight(2 * zoom);
	proportion = lerp(proportion, slider.value(), 0.1);
	let last = floor(detail * proportion);
	last = min(last, detail);
	for (let i = 0; i < last; i++) {
		let ay = map(i, 0, detail, 0, TAU);
		let ax = random(-PI / 7, PI / 7);
		let bulge = 50 * noise(i / 30) * sin(ay);
		let w = 220 + bulge;
		let h = 300 + bulge / 3;
		rotateY(TAU / detail);
		push();
		translate(w / 2.5, 0, 0);
		rotateZ(PI / 36);
		fill('cornsilk');
		stroke(random(225, 255), 72, 80, 220);
		arc(0, 0, w, h, -PI * 0.78, PI * 0.7, OPEN);
		push();
		translate(-w / 2.5, -118, 0);
		noFill();
		stroke(random(200, 222), random(160, 184), random(100, 135), 160);
		arc(-10, 0, w / 4, 30, 0, HALF_PI);
		translate(0, 260, 0);
		arc(10, 0, w / 3, 30, 3 * HALF_PI, 3.8 * HALF_PI);

		pop();
		noFill();
		rotateY(TAU / detail);
		stroke(random(80, 120), random(140, 220), 80, 180, OPEN);
		arc(0, 0, w, h, -PI * 0.68, ax);
		stroke(random(125, 255), 72, 80, 180, OPEN);
		arc(0, 0, w, h, ax, PI * 0.65);

		// seeds & core
		if (last < detail && (i == 0 || i == last - 1)) {
			push();
			fill(86, 43, 12, 180);
			noStroke();
			translate(-60, 0, 0);
			ellipsoid(6, 20);
			noFill();
			stroke('rgba(87,128,0,0.35)');
			strokeWeight(1 * zoom);
			if (i == last - 1) translate(0, 0, -6);
			arc(0, 0, 90, 120, -PI * 0.68, PI * 0.65);
			pop();
		}
		pop();

		// calyx
		if (i % 8 == 0) {
			push();
			translate(0, 130, 0);
			noFill();
			strokeWeight(4 * zoom);
			stroke('rgba(52,44,32,0.31)');
			arc(0, 0, 15, 10, -HALF_PI, random(QUARTER_PI));
			stroke('rgba(222,184,135,0.61)');
			arc(0, 0, 30, 20, -HALF_PI, random(QUARTER_PI));
			pop();
		}
	}
	pop();

	//stem
	push();
	noStroke();
	translate(0, -105, 0);
	fill(random(77, 97), 58, 32, 120);
	cylinder(4, 30);
	translate(0, -15, 0);
	for (let i = 0; i < 20; i++) {
		fill(random(77, 97), 58, 32, 120);
		rotateZ(noise(i / 40) / 20);
		cylinder(4 + i * i / 400, 5);
		translate(0, -5, 0);
	}
	pop();
}

function keyPressed() {
	noiseSeed(random(1000));
	rseed = random(1000);
}