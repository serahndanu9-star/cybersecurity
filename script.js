let threats = 0;
let firewallOn = true;
let scanning = false;

const threatCount =
document.getElementById("threats");
const networkStatus =
document.getElementById("networkStatus");
const firewall =
document.getElementById("firewall");
const score =
document.getElementById("score");
const radar =
document.getElementById("radar");
const radarStatus =
document.getElementById("radarStatus");
const threatInfo =
document.getElementById("threatInfo");
const protection =
document.getElementById("protection");
const logs =
document.getElementById("logs");

function addLog(message) {
    const entry =
document.createElement("div");

    entry.className = "log-entry";
    entry.textContent =
    "[" + new
Date().toLocaleTimeString() + "]" +
message;
    
    logs.prepend(entry);

    while (logs.children.length > 50) {
        logs.lastElementChild.remove();
    }
} 

function scanNetwork() {
    if (scanning) return;

    scanning = true;

document.getElementById("scanBtn").ariaDisabled
= true;

    radarStatus.textContent = "SCANNING IN PROGRESS...";
    addLog("Network scan started.");

    setTimeout(() => {
        radarStatus.textContent = "NETWORK SCAN COMPLETE";
        addLog("Simulation scan completed.");
        scanning = false;

document.getElementById("scanBtn").disabled 
= false;
    }, 2000);
} 

function simulateThreat() {
    threats++;

    threatCount.textContent = threats;

    threatInfo.textContent = 
    " Suspicious simulated activity detected!";

    networkStatus.textContent = "ALERT";
    networkStatus.className = "red";

    const node =
document.createElement("div");

    node.className = "node threat-node";
    node.style.top = (15 + Math.random() *
70) + "%";
    node.style.left = (15 + Math.random() *
70) + "%";

    radar.appendChild(node);

    addLog("WARNING: Simulated threat detected.");

    if (firewallOn) {
        addLog("FIREWALL: Simulated threat blocked.");
        protection.textContent = "Simulated threat blocked.";
    } else {
        protection.textContent = 
            "Firewall OFF. protection reduced.";
    }

    score.textContent = Math.max(0, 100 -
threats * 5) + "%";
} 

function toggleFirewall() {
    firewallOn = !firewallOn;

    firewall.textContent = firewallOn ?
"ACTIVE" : "OFF";
    firewall.className = firewallOn ?
"green" : "red";

    addLog(firewallOn ?
        "Firewall activated." :
        "WARNING: Firewall deactivated.");

    protection.textContent = firewallOn ?
        "Firewall protection resorted." :
        "Firewall is OFF. protection reduced.";
} 

document.getElementById("scanBtn").addEventL
istener("click", scanNetwork);
document.getElementById("threatBtn").addEven
tListener("click", simulateThreat);
document.getElementById("firewallBtn").addEv 
entListener("click", toggleFirewall);

addLog("All dashboard controls initialized.");