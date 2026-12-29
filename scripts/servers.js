// list of servers
const serverList = [
	// tf2
	{
		id: "tf2CustomMaps",
		name: "Vio's Arcade | TF2 Custom Maps",
		ip: "play.viosarcade.xyz:25565",
		game: "tf2",
		motd: "memefort",
	},
	{
		id: "tf2SoapDM",
		name: "Vio's Arcade | TF2 SoapDM",
		ip: "play.viosarcade.xyz:27335",
		game: "tf2",
		motd: "memefort_soapdm",
	},
	{
		id: "tf2Vscript",
		name: "Vio's Arcade | TF2 Vscript Maps",
		ip: "play.viosarcade.xyz:51840",
		game: "tf2",
		motd: "memefort_vscript",
	},
	{
		id: "tf2SecretBase",
		name: "Vio's Arcade | TF2 The Secret Base",
		ip: "play.viosarcade.xyz:27005",
		game: "tf2",
	},
	{
		id: "tf2Vanilla",
		name: "Vio's Arcade | TF2 Vanilla",
		ip: "play.viosarcade.xyz:27664",
		game: "tf2",
		motd: "memefort_vanilla",
	},
	{
		id: "tf2VanillaNoSniper",
		name: "Vio's Arcade | TF2 Trade Minecraft",
		ip: "play.viosarcade.xyz:27663",
		game: "tf2",
		motd: "memefort_trademc",
	},
	// of
	{
		id: "openFortressDM",
		name: "Vio's Arcade | Open Fortress DM",
		ip: "play.viosarcade.xyz:27015",
		game: "hl2dm",
		overrideGame: "of",
		motd: "dagobah",
	},
	{
		id: "openFortressTDM",
		name: "Vio's Arcade | Open Fortress Team DM",
		ip: "play.viosarcade.xyz:34560",
		game: "hl2dm",
		overrideGame: "of",
		motd: "dagobah",
	},
	{
		id: "openFortressAllClassDM",
		name: "Vio's Arcade | OF All-Class DM",
		ip: "play.viosarcade.xyz:27665",
		game: "hl2dm",
		overrideGame: "of",
		motd: "dagobah",
	},
	{
		id: "openFortressZombie",
		name: "Vio's Arcade | OF Zombie Infection + Arsenal",
		ip: "play.viosarcade.xyz:27666",
		game: "hl2dm",
		overrideGame: "of",
		motd: "dagobah",
	},
	// tf2classic
	{
		id: "tf2c1",
		name: "Vio's Arcade | TF2C #1 - Vanilla Gameplay",
		ip: "play.viosarcade.xyz:15565",
		game: "hl2dm",
		overrideGame: "tf2classic",
	},
	{
		id: "tf2c2",
		name: "Vio's Arcade | TF2C #2 - Custom Maps",
		ip: "play.viosarcade.xyz:27020",
		game: "hl2dm",
		overrideGame: "tf2classic",
		//motd: "tf2c_motd",
	},
	{
		id: "tf2c3",
		name: "Vio's Arcade | TF2C DM #1 - Deathmatch Reclassified Mix",
		ip: "play.viosarcade.xyz:5520",
		game: "hl2dm",
		overrideGame: "tf2classic",
	},
	{
		id: "tf2c4",
		name: "Vio's Arcade | TF2C DM #2 - Deathmatch Mode",
		ip: "play.viosarcade.xyz:27974",
		game: "hl2dm",
		overrideGame: "tf2classic",
	},	
	{
		id: "tf2c5",
		name: "Vio's Arcade | TF2C DM #3 - Zombie Infection Mode",
		ip: "play.viosarcade.xyz:27980",
		game: "hl2dm",
		overrideGame: "tf2classic",
		//motd: "xperience",
	},
	{
		id: "tf2c6",
		name: "Vio's Arcade | TF2C DM #4 - Merc CTF / DOM Mode",
		ip: "play.viosarcade.xyz:27979",
		game: "hl2dm",
		overrideGame: "tf2classic",
	},
	// pf2
	{
		id: "pf2",
		name: "Vio's Arcade | Pre-Fortress 2",
		ip: "play.viosarcade.xyz:26335",
		game: "hl2dm",
		overrideGame: "pf2",
	},
	// tf2goldrush
	{
		id: "tf2goldrush",
		name: "Vio's Arcade | TF2: Gold Rush",
		ip: "play.viosarcade.xyz:27008",
		game: "tf2",
		overrideGame: "tf2goldrush",
	},	
	// css
	{
		id: "css",
		name: "Vio's Arcade | Counter-Strike: Source DM",
		ip: "play.viosarcade.xyz:22015",
		game: "css",
	},
	// fortressforever
	{
		id: "fortressforever",
		name: "Vio's Arcade | Fortress Forever",
		ip: "play.viosarcade.xyz:23535",
		game: "fortressforever",
	},	
	// goonsquad + hl2dm
	{
		id: "hl2dm",
		name: "Vio's Arcade | Half-Life 2 Deathmatch",
		ip: "play.viosarcade.xyz:23555",
		game: "hl2dm",
		//overrideGame: "goonsquad",
	},
	// tfc
	{
		id: "tfcFoldyBasement",
		name: "Vio's Arcade | TFC - Old Foldy's Basement",
		ip: "play.viosarcade.xyz:34531",
		game: "tfc",
	},
	// hldm
	{
		id: "hldmFoldyPlayhouse",
		name: "Vio's Arcade | HLDM - Old Foldy's Playhouse",
		ip: "play.viosarcade.xyz:27970",
		game: "hldm",
	},
	// dmc
	{
		id: "dmcFoldyDungeon",
		name: "Vio's Arcade | DMC - Old Foldy's Dungeon",
		ip: "play.viosarcade.xyz:27971",
		game: "dmc",
	},
	// ricochet
	{
		id: "ricochet",
		name: "Vio's Arcade | Ricochet",
		ip: "play.viosarcade.xyz:21565",
		game: "ricochet",
	},	
	// svencoop
	{
		id: "svencoop",
		name: "Vio's Arcade | Sven Co-op",
		ip: "play.viosarcade.xyz:27972",
		game: "svencoop",
	},
	// quake
	{
		id: "quakeVanilla",
		name: "Vio's Arcade | QuakeWorld (Vanilla)",
		ip: "play.viosarcade.xyz:27961",
		game: "quake1",
		overrideMap: "quakeworld",
	},
	{
		id: "quakeTeamFortress",
		name: "Vio's Arcade | QuakeWorld Team Fortress (FortressOne)",
		ip: "play.viosarcade.xyz:27962",
		game: "quake1",
		overrideMap: "quaketf",
	},
	// quake3
	{
		id: "quake3",
		name: "Vio's Arcade | Quake 3 Unlagged",
		ip: "play.viosarcade.xyz:27963",
		game: "quake3",
	},
	// quakelive
	{
		id: "quakelive",
		name: "Vio's Arcade | Quake Live",
		ip: "play.viosarcade.xyz:27964",
		game: "quakelive",
	},
	// doom3
	{
		id: "doom3",
		name: "Vio's Arcade | Doom 3",
		ip: "play.viosarcade.xyz:10669",
		game: "doom3",
	},
	// jk2
	{
		id: "jk2",
		name: "Vio's Arcade | JK2",
		ip: "play.viosarcade.xyz:27973",
		game: "swjk",
	},
	// halo
	{
		id: "halo",
		name: "Vio's Arcade | Halo CE | Classic Slayer Pro",
		ip: "play.viosarcade.xyz:2103",
		game: "halo",
	},
	// ut
	{
		id: "ut",
		name: "Vio's Arcade | Unreal Tournament",
		ip: "play.viosarcade.xyz:7778",
		game: "ut",
	},	
	// minecraft
	{
		id: "minecraft",
		name: "Vio's Arcade | Minecraft",
		ip: "play.viosarcade.xyz:35565",
		game: "minecraft",
		overrideMap: "world",
		dynmap: "https://dynmap.viosarcade.xyz/",
	},
	// minecraft beta
	{
		id: "minecraftbeta",
		name: "Vio's Arcade | Minecraft Beta",
		ip: "play.viosarcade.xyz:24566",
		game: "minecraftbeta",
		overrideMap: "thebetawasbetter",
		dynmap: "https://betamap.viosarcade.xyz/",
	},
	// minecraft classic
	{
		id: "minecraftclassic",
		name: "Vio's Arcade | Minecraft Classic",
		ip: "play.viosarcade.xyz:45566",
		game: "minecraft",
		overrideMap: "classicube",
		dynmap: "https://classicmap.viosarcade.xyz/",
	},
	// hytale
	//{
	//	id: "hytale",
	//	name: "Vio's Arcade | Hytale",
	//	ip: "play.viosarcade.xyz:5521",
	//	game: "minecraft",
	//	overrideMap: "hytale",
	//	overrideGame: "hytale",
	//	//dynmap: "http://play.viosarcade.xyz:POOT_DYNMAP_HERE/",
	//},	
	// ace of spades
	{
		id: "buildandshoot",
		name: "Vio's Arcade | Ace of Spades Classic",
		//ip: "play.viosarcade.xyz:32887",
		ip: "play.viosarcade.xyz:32886",
		game: "buildandshoot",
		overrideMap: "aceofspades",
		dynmap: "https://aos.viosarcade.xyz/",
	},		
	// armagetron
	{
		id: "armagetron",
		name: "Vio's Arcade | Armagetron Deathmatch",
		ip: "play.viosarcade.xyz:4534",
		game: "armagetron",
		overrideMap: "The_Grid",
	},
	// mumble
	{
		id: "mumble",
		name: "Vio's Arcade | Murmur Bunker",
		ip: "play.viosarcade.xyz:64738",
		game: "mumble",
		slotsGame: "mumbleping",
		overrideMap: "mumble",
	}
];

// list of Steam games, for direct connection
const steamGames = ["tf2", "tf2classic", "of", "pf2", "tfport", "css", "goonsquad", "tfc", "hldm", "hl2dm", "dmc", "ricochet", "svencoop", "fortressforever", "quakelive", "portalcoop", "tf2goldrush"];

// general variables
const RESOURCES_URL = "https://resources.viosarcade.xyz";
const HOSTNAME = "play.viosarcade.xyz";
const API_BASE_URL = "https://api.raccoonlagoon.com/v1/";

// preload critical images
function preloadImages(...urls) {
	urls.forEach((url) => {
		const img = new Image();
		img.src = url;
	});
}

// load images as soon as script is parsed
preloadImages(
	`${RESOURCES_URL}/status/offline.png`,
	`${RESOURCES_URL}/status/online.png`,
	`${RESOURCES_URL}/games/unknown.png`,
	`${RESOURCES_URL}/maps/unknown.png`,
);

// fetch base IP
var baseIP = HOSTNAME;
function fetchBaseIP() {
	const url = `${API_BASE_URL}resolve-dns?hostname=${HOSTNAME}`;
	fetch(url)
		.then((response) => response.json())
		.then((data) => updateConnectLinks(data))
		.catch((error) => console.error("Error fetching IP:", error));
}

// update base IP and any existing elements
function updateConnectLinks(data) {
	if (!data.error) {
		baseIP = data.address;

		document.querySelectorAll(".steam").forEach((connectElement) => {
			connectElement.href = connectElement.href.replace(HOSTNAME, baseIP);
		});
	}
}

// main function to initialize the server list
function initializeServerList() {
	// loop through every server
	const container = document.getElementById("servers");
	serverList.forEach((server) => {
		const serverElement = createServerElement(server);
		container.appendChild(serverElement);
		fetchServerData(server, serverElement);
	});
}

// generate dummy server entries
function createServerElement(server) {
	// REDCHANIT: motd handling
	const { id, name, overrideGame, game, motd } = server;
	const serverGame = overrideGame || game;

	// create entry element
	const serverElement = document.createElement("div");
	serverElement.id = id;
	serverElement.className = "server";

	// populate entry with temp info
	// REDCHANIT: hide server info button if motd doesn't exist
	serverElement.innerHTML = `
			<div class="serverTitle">
				<img class="serverStatus" src="${RESOURCES_URL}/status/offline.png" alt="status" draggable="false">
				<img class="serverGame" src="${RESOURCES_URL}/games/${serverGame}.png" alt="${serverGame}" onerror="this.onerror=null; this.src='${RESOURCES_URL}/games/unknown.png';" draggable="false">
				<div>${name}</div>
			</div>
			<div class="serverContent">
				<img class="serverMap asyncImage" src="${RESOURCES_URL}/maps/unknown.png" alt="map" draggable="false">
				<div class="serverMapName"><b>Map:</b> ---</div>
				<div class="serverPlayers"><b>Players:</b> ---</div>
			</div>
			<div class="serverButtons">
				${server.motd ? `<a href="${server.motd}" class="serverButton serverInfo" style="width:100%;" draggable="false"><div class="info"></div></a>` : `<a class="serverButton serverInfo" style="width:100%;" draggable="false">...</a>`}
			</div>
		`;
	return serverElement;
}

// fetch server data from api
function fetchServerData(server, serverElement) {
	const url = `${API_BASE_URL}server-info?ip=${server.ip}&g=${server.game}`;
	fetch(url)
		.then((response) => response.json())
		.then((data) => fetchSlots(data, server))
		.then((data) => updateServerElement(data, server, serverElement))
		.catch((error) => console.error("Error fetching server data:", error));
}

// some games report 0 max players; slotsGame names a second query that knows the real slot count
// (mumble: "mumble" has the users but maxClients 0, "mumbleping" has the slots but 0 users)
function fetchSlots(data, server) {
	if (!server.slotsGame || data.error || data.maxClients) return data;
	return fetch(`${API_BASE_URL}server-info?ip=${server.ip}&g=${server.slotsGame}`)
		.then((response) => response.json())
		.then((slots) => {
			if (!slots.error && slots.maxClients) data.maxClients = slots.maxClients;
			return data;
		})
		.catch(() => data);
}

// display server data once fetched
function updateServerElement(data, server, serverElement) {
	const { overrideMap, dynmap } = server;
	const canConnect = steamGames.includes(server.overrideGame || server.game);

	// check if server is offline/has an error
	if (data.error) {
		serverElement.classList.add("offline");

		serverElement.querySelector(".serverMapName").innerHTML = "<b>Offline!</b>";
		serverElement.querySelector(".serverPlayers").innerHTML = "";

		return;
	}

	// set updated server info
	// server returned data, so it's online
	serverElement.querySelector(".serverStatus").src =
		`${RESOURCES_URL}/status/online.png`;

	// update map image
	// REDCHANIT: regex for quake3
	const serverMap = overrideMap || data.currentMap.replace(/^(?<=)game\/mp\/*/, "");
	const mapImage = serverElement.querySelector(".serverMap");
	mapImage.dataset.src = `${RESOURCES_URL}/maps/${server.overrideGame || server.game}/${serverMap}.png`;
	loadMapImage(mapImage);

	serverElement.querySelector(".serverMapName").textContent = `Map: ${serverMap}`;
	serverElement.querySelector(".serverMapName").title = serverMap;

	// server player list
	const playersElement = serverElement.querySelector(".serverPlayers");
	const numOfBots = data.numBots > 0 ? ` (${data.numBots} Bots)` : "";
	playersElement.innerHTML = `<b>Players:</b> ${data.numHumans}/${data.maxClients}${numOfBots}`;

	// only show the table if there are players
	const playerList = data.humanData.map((player) => player.name).join("\n");
	if (data.numHumans > 0) {
		playersElement.classList.add("tooltip");
		playersElement.title = playerList;
	}

	// server buttons
	// servers that host a Steam game will replace the copy ip button with a connect button
	// REDCHANIT: hide server info button if motd doesn't exist
	const buttonsHtml = `
			<a ${canConnect ? `href="steam://connect/${baseIP+data.serverIP.replace(HOSTNAME, "")}"` : ""} class="serverButton serverConnect${canConnect ? ` steam` : ""}" ${!canConnect ? `onclick="navigator.clipboard.writeText('${data.serverIP}');"` : ""} draggable="false">
				${canConnect ? "Connect" : "Copy IP"}
			</a>
			${dynmap ? `<a href="${dynmap}" class="serverButton serverDynmap" draggable="false"><div class="dynmap"></div></a>` : ""}
			${server.motd ? `<a href="${server.motd}" class="serverButton serverInfo" draggable="false"><div class="info"></div></a>` : ""}
		`;
	serverElement.querySelector(".serverButtons").innerHTML = buttonsHtml;
}

// asynchronously load map images, not replacing if they can't be found
function loadMapImage(mapElement) {
	"use strict";
	const img = new Image();
	img.src = mapElement.dataset.src;
	img.onload = () => {
		mapElement.classList.remove("asyncImage");
		mapElement.src = mapElement.dataset.src;
	};
	img.onerror = () => {
		mapElement.src = `${RESOURCES_URL}/maps/unknown.png`;
	};
}

// initialize on DOM load
document.addEventListener("DOMContentLoaded", (event) => {
	fetchBaseIP();
	initializeServerList();
});