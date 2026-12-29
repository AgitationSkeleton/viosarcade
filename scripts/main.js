const params = new Proxy(new URLSearchParams(window.location.search), {
	get: (searchParams, prop) => searchParams.get(prop),
});
var gameMode = params.game;
var schizo = 0;

document.addEventListener('DOMContentLoaded', (event) => {
	if (gameMode == 1) {
		document.body.classList.add("gameMode");
		
		document.querySelectorAll(".siteLink").forEach((siteLink) => {
			siteLink.href = siteLink.href+"?game=1"
		});
	}

	document.getElementById("headerNav").addEventListener('click', navToggle);

	// schizo check
	var path = window.location.pathname;
	var page = path.split("/").pop();
	if ((page == "secretbase") || (page == "secretbase.html")) schizo = 1;
	if (schizo) {
		document.getElementById("yoda").classList.add("creepypastaGlow");
		document.getElementById("yodaImage").classList.add("creepypastaShaker");
	}

	document.getElementById("yodaImage").addEventListener('click', yoda);
	document.getElementById("yodaText").addEventListener('click', yodaHide);
});

function navToggle() {
	if (document.getElementById("nav").classList.contains("show")) {
		document.getElementById("nav").classList.remove("show");
		document.getElementById("headerNav").innerHTML = "Sitemap ▼";
	} else {
		document.getElementById("nav").classList.add("show");
		document.getElementById("headerNav").innerHTML = "Sitemap ▲";
	}
}

// preload sounds
const yodaSound = new Audio("sounds/yodalaugh.mp3");
const yodaSoundCreepy = new Audio("sounds/yodacreepy.mp3");

function yoda() {
	(schizo ? yodaSoundCreepy : yodaSound).load();
	(schizo ? yodaSoundCreepy : yodaSound).play();
	jQuery.get((schizo ? 'yodas_thoughts.txt' : 'yodas_wisdom.txt'), function(fulltext) {
		// schizo execution
		if (schizo) {
			document.getElementById("yodaImage").src = "images/creepypasta/yoda.gif";
	
			document.getElementById("title").classList.add("creepypastaGlitch");
			document.getElementById("headerBackground").classList.add("creepypastaHeader");
			document.getElementById("gameLogo").classList.add("creepypastaLogo");
			document.getElementById("gameLogo").src = "images/creepypasta/placeholderbg.png";
			document.getElementById("contentInner").classList.add("creepypastaBackground");
			document.getElementById("contentText").innerHTML = "";
			document.querySelectorAll(".contentHeader").forEach((contentHeader) => {
				contentHeader.innerHTML = "YOU ARE BEING MONITORED"
			});
			document.getElementById("footerInner").innerHTML = "TURN BACK";
			document.querySelectorAll("#navInner a").forEach((navLink) => {
				navLink.innerHTML = "›RUN"
			});
		}

		var seed = Math.random();
		var quotes = fulltext.split(/\r?\n/);
		var quotenum = Math.round(seed*(quotes.length-1));
		var quote = quotes[quotenum];

		document.getElementById("yodaText").innerHTML = "“"+quote+"”";
		document.getElementById("yodaText").classList.add("show");
	});
}

function yodaHide() {
	document.getElementById("yodaText").classList.remove("show");
}

// mumble sidebar widget (styled after the mumble.com client skin)
const mumbleServer = {
	name: "Vio's Arcade | Murmur Bunker",
	ip: "play.viosarcade.xyz:64738",
	// sub-channels under the root channel; icon shows to the right of the name
	channels: [
		{ name: "Red", icon: "images/mumble/team_red.png" },
		{ name: "Blue", icon: "images/mumble/team_blue.png" },
		{ name: "Green", icon: "images/mumble/team_green.png" },
		{ name: "Yellow", icon: "images/mumble/team_yellow.png" },
	],
};
const MUMBLE_API = "https://api.raccoonlagoon.com/v1/server-info";

function mumbleEscape(text) {
	const div = document.createElement("div");
	div.textContent = text;
	return div.innerHTML;
}

function createMumbleWidget() {
	const navInner = document.getElementById("navInner");
	if (!navInner || gameMode == 1) return;

	const channels = mumbleServer.channels.map((c) => `
			<div class="mumbleRow mumbleChannel">${mumbleEscape(c.name)}${c.icon ? `<img class="mumbleTeam" src="${c.icon}" alt="" draggable="false">` : ""}</div>`).join("");

	const widget = document.createElement("div");
	widget.id = "mumbleWidget";
	widget.innerHTML = `
		<div class="mumbleBar"><img src="images/mumble/logo.png" alt="mumble.com" draggable="false"></div>
		<div class="mumbleTree">
			<div class="mumbleRow mumbleRoot" title="${mumbleEscape(mumbleServer.name)}">${mumbleEscape(mumbleServer.name)}</div>
			<div class="mumbleUsers"><div class="mumbleRow mumbleEmpty">loading...</div></div>
			${channels}
		</div>
		<div class="mumbleFoot">
			<span class="mumbleCount">---</span>
			<span class="mumbleButtons">
				<!-- browser client, not set up yet: uncomment once mumble.viosarcade.xyz is live -->
				<!--<a class="mumbleJoin" href="https://mumble.viosarcade.xyz/" target="_blank" title="Join from your browser, no install">Join (Web)</a>-->
				<a class="mumbleJoin" href="mumble://${mumbleServer.ip}/?version=1.2.0" title="Opens your Mumble client">Join</a>
			</span>
		</div>
		<div class="mumbleAddr" title="Click to copy">${mumbleEscape(mumbleServer.ip)}</div>
	`;
	// above the 88x31 buttons (or at the end of the sidebar if a page has none)
	navInner.insertBefore(widget, document.getElementById("navBanners"));

	// keep the server name on one line: shrink its font until it fits (down to 8px, then it ellipsizes)
	const root = widget.querySelector(".mumbleRoot");
	for (let size = 12; size > 8 && root.scrollWidth > root.clientWidth; size -= 0.5) {
		root.style.fontSize = `${size - 0.5}px`;
	}

	widget.querySelector(".mumbleAddr").addEventListener("click", (e) => {
		navigator.clipboard.writeText(mumbleServer.ip);
		e.target.textContent = "copied!";
		setTimeout(() => { e.target.textContent = mumbleServer.ip; }, 1200);
	});

	updateMumbleWidget(widget);
	// refresh every 2 minutes while the tab is visible (the status API is rate-limited per visitor)
	setInterval(() => { if (!document.hidden) updateMumbleWidget(widget); }, 120000);
}

function updateMumbleWidget(widget) {
	const get = (g) => fetch(`${MUMBLE_API}?ip=${mumbleServer.ip}&g=${g}`).then((r) => r.json()).catch(() => ({ error: true }));
	// "mumbleping" gives slots, "mumble" gives the user list (no channel info)
	Promise.all([get("mumbleping"), get("mumble")]).then(([ping, info]) => {
		const online = !ping.error || !info.error;
		widget.classList.toggle("offline", !online);

		const users = (!info.error && info.humanData) ? info.humanData.map((p) => p.name).filter(Boolean) : [];
		// "mumbleping" always reports 0 users, so the count comes from "mumble"
		const count = !info.error ? (info.numHumans || users.length) : 0;
		const max = !ping.error && ping.maxClients ? `/${ping.maxClients}` : "";
		widget.querySelector(".mumbleCount").textContent = online ? `${count}${max} online` : "offline";

		const list = widget.querySelector(".mumbleUsers");
		if (!online) {
			list.innerHTML = `<div class="mumbleRow mumbleEmpty">server offline</div>`;
		} else if (users.length) {
			list.innerHTML = users.map((u) => `<div class="mumbleRow mumbleUser"><span class="mumbleIconUser"></span>${mumbleEscape(u)}</div>`).join("");
		} else {
			list.innerHTML = count > 0 ? `<div class="mumbleRow mumbleEmpty">${count} connected</div>` : "";
		}
	});
}

document.addEventListener("DOMContentLoaded", createMumbleWidget);