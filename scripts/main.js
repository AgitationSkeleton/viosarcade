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
// per-channel user list from our own server (cached there for 10 s); MUMBLE_API is the fallback
const MUMBLE_STATUS = "https://mumble.viosarcade.xyz/status.json";

function mumbleEscape(text) {
	const div = document.createElement("div");
	div.textContent = text;
	return div.innerHTML;
}

function createMumbleWidget() {
	const navInner = document.getElementById("navInner");
	if (!navInner || gameMode == 1) return;

	const channels = mumbleServer.channels.map((c) => `
			<div class="mumbleRow mumbleChannel">${mumbleEscape(c.name)}${c.icon ? `<img class="mumbleTeam" src="${c.icon}" alt="" draggable="false">` : ""}</div>
			<div class="mumbleUsers mumbleChanUsers" data-channel="${mumbleEscape(c.name.toLowerCase())}"></div>`).join("");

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
				<a class="mumbleJoin" href="https://mumble.viosarcade.xyz/" target="_blank" title="Join from your browser, no install">Join (Web)</a>
				<a class="mumbleJoin" href="mumble://${mumbleServer.ip}/?version=1.2.0" title="Opens your Mumble client">Join</a>
			</span>
		</div>
		<div class="mumbleAddr" title="Click to copy">${mumbleEscape(mumbleServer.ip)}</div>
	`;
	// above the 88x31 buttons (or at the end of the sidebar if a page has none)
	navInner.insertBefore(widget, document.getElementById("navBanners"));

	// on mobile the widget is hidden, so list Mumble as a plain link like Heatmap/SourceBans/HLStatsX
	const navLink = document.createElement("a");
	navLink.href = "https://mumble.viosarcade.xyz/";
	navLink.className = "externalLink mumbleNavLink";
	navLink.target = "_blank";
	navLink.textContent = "›Mumble";
	const hlstats = [...navInner.querySelectorAll(":scope > a")].find((a) => a.href.includes("hlstatsx."));
	navInner.insertBefore(navLink, hlstats ? hlstats.nextSibling : widget);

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
	// refresh every 45 s while the tab is visible (our status endpoint is cached server-side;
	// the rate-limited fallback API is only hit if it fails)
	setInterval(() => { if (!document.hidden) updateMumbleWidget(widget); }, 45000);
}

function mumbleUserRows(users) {
	return users.map((u) => {
		const state = u.deafened ? "deafened" : u.muted ? "muted" : "";
		return `<div class="mumbleRow mumbleUser${state ? " mumbleMuted" : ""}"${state ? ` title="${state}"` : ""}><span class="mumbleIconUser"></span>${mumbleEscape(u.name)}</div>`;
	}).join("");
}

function updateMumbleWidget(widget) {
	fetch(MUMBLE_STATUS, { cache: "no-store" })
		.then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
		.then((status) => {
			if (!status.online || !Array.isArray(status.channels)) throw new Error("status offline");
			widget.classList.remove("offline");
			const count = Number(status.users) || 0;
			widget.querySelector(".mumbleCount").textContent = `${count}${status.maxUsers ? `/${status.maxUsers}` : ""} online`;
			const root = status.channels.find((c) => c.parent < 0) || { users: [] };
			const byName = new Map(status.channels.filter((c) => c.parent >= 0).map((c) => [String(c.name).toLowerCase(), c]));
			widget.querySelector(".mumbleTree > .mumbleUsers").innerHTML = mumbleUserRows(root.users || []);
			for (const el of widget.querySelectorAll(".mumbleChanUsers")) {
				const ch = byName.get(el.dataset.channel);
				el.innerHTML = ch ? mumbleUserRows(ch.users || []) : "";
			}
		})
		.catch(() => updateMumbleWidgetFallback(widget));
}

// old source: total user list without channel info
function updateMumbleWidgetFallback(widget) {
	for (const el of widget.querySelectorAll(".mumbleChanUsers")) el.innerHTML = "";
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