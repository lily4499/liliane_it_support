const $ = (id) => document.getElementById(id),
  ids = [
    "1xs2nnED3LurhCZcmxMVKDHk0pFIeBABh",
    "16NYfK3H3dbB2tc8fJ7wq-M4PxvTwvRq8",
    "1-4lg6uRoR705a6t4GhVPqXNFm3CMkwY6",
    "1oxQ9yYGOmdX7xyx1dPMC1RKEPKgVfIo3",
    "1PIQUP7qQUBtvWJlyPo9TpOgtkJv-nJpV",
    "1ARYKphKz9hSxp-g13GORrso2M3DELQpL",
    "1kqP2uf0EQzPiW50UODIG8ZylUwOK-1dV",
    "1_DCMJCiJDPyHYXPCNPaMeLMMb651LKF9",
    "1G7DVYMCOU7xw19H60G03dc0qQiSA7llr",
    "1HLqEeETJMmtBKDtzCYYoPCCXj6TDEz6u",
    "1ZZDGxtqDX6iVonPZGth1aE8Zqh4t8aPr",
    "1SLpfjFyks0uNqe9oHB6VTsGKfuMGPEgC",
    "1q8L1_kJxwrKmXQPx9B-ZUIgtvrpQN0bO",
    "1zbZx_63ffye5E4ml0auDcHOH0heWp1q7",
    "1-ZzvoZj03XZEIVH_Vq6vizRlwHa6ZCed",
    "1fX-1CledeckDIDk3rp9b-Gjof0vJUoPj",
    "1RyjqKIUw5ocscGg1m5Fm5OfhXOBlxiYf",
    "1EPI0yYaJKbA9LzqjfbV-E9HXy66nDdCt",
  ],
  data = [
    [
      "Mobile device management",
      "An employee lost a company iPad.",
      "I matched the device name, sent a remote erase and left a return message.",
      "I confirmed the device showed Erased.",
      "Company files were protected even while the iPad was missing.",
      "iPadOS · Remote wipe",
      "3 0",
    ],
    [
      "Backup and recovery",
      "Two magazine images needed earlier versions.",
      "I restored both images and compared their names and modification times with the request.",
      "Both restored images matched the requested versions.",
      "The team could continue editing without recreating its work.",
      "OneDrive · File recovery",
      "3 4",
    ],
    [
      "Moving to the cloud",
      "The team needed more test machines and shared storage.",
      "I created two virtual machines, deployed a server and configured an Azure file share.",
      "The server showed Running and the share showed Active.",
      "The team had space to test and store files without another physical server.",
      "Microsoft Azure · Hyper-V",
      "6 4",
    ],
    [
      "ServiceNow help desk",
      "A website changed without permission while two other requests waited.",
      "I escalated the website report to Level 2, recovered a spreadsheet and answered an IP address question.",
      "Of nine tickets, six had documented outcomes and three needed follow-up.",
      "The next shift knew who owned each open ticket.",
      "ServiceNow · Incident management",
      "0",
    ],
    [
      "Account and device security",
      "A shared laptop needed consistent sign-in rules and protection on public Wi-Fi.",
      "I configured account policies, reviewed firewall settings and checked drive encryption.",
      "The laptop had stronger sign-in rules and a protected system drive.",
      "Employees could take the laptop off-site with better protection for stored files.",
      "BitLocker · Firewall · Defender · Group Policy",
      "3 1",
    ],
    [
      "Cybersecurity in action",
      "The inbox mixed suspicious messages with routine company mail.",
      "I checked senders, links and requests, then reviewed browser privacy and antivirus settings.",
      "I removed suspicious messages and kept legitimate mail available.",
      "Employees could keep working with fewer risky messages in their inbox.",
      "Email security · Chrome · Firefox",
      "3",
    ],
    [
      "Shared office printing",
      "Employees needed a more private place to pick up documents.",
      "I shared the director’s HP printer and changed the default printer on Office2.",
      "The shared printer became the default destination.",
      "Employees could collect sensitive printouts in the intended office.",
      "Windows · Printer sharing",
      "0 4",
    ],
    [
      "Office network setup",
      "A new office had no shared internet connection.",
      "I connected the modem, router and workstations, then secured wireless access.",
      "I set up both Ethernet and protected Wi-Fi connections.",
      "Employees could connect from desks and shared work areas.",
      "Ethernet · Wi-Fi · TCP/IP",
      "2",
    ],
    [
      "New hire access",
      "Four employees needed accounts and each shift needed separate files.",
      "I created personal accounts, restricted folders by shift and limited temporary access.",
      "Four new hires had individual accounts with team-specific access.",
      "Employees could use their own sign-ins and access the files their shift needed.",
      "Active Directory · Group Policy",
      "1 3",
    ],
    [
      "Linux workstation support",
      "When an employee left, several files needed new owners.",
      "I reassigned the files and checked ownership in the terminal. I also tested remote support.",
      "The intended employees owned the files and I confirmed an SSH session.",
      "The team could continue its work after the handover.",
      "Linux · SSH · chown · UFW",
      "4 1",
    ],
    [
      "PowerShell and Bash",
      "Building test computers one at a time took repeated manual steps.",
      "I wrote a loop to create virtual machines and used Bash to log disk space.",
      "I confirmed three test machines were running after one script run.",
      "IT could repeat the setup and keep a record of disk usage.",
      "PowerShell · Bash · Hyper-V",
      "5 4",
    ],
    [
      "Network troubleshooting",
      "The workstation could reach local computers but lost its route to the internet.",
      "I compared local and external responses, corrected the gateway and repeated the tests.",
      "The provider’s router replied after the change.",
      "I restored the route without disrupting local connections. The next check is the employee’s website.",
      "TCP/IP · DNS · ping · tracert",
      "2 0",
    ],
    [
      "Remote employee support",
      "Mary needed a connection to the office from home.",
      "I configured a Windows VPN profile and tested the sign-in.",
      "SalesVPN showed Connected. I would next test the exact folder Mary needs.",
      "The VPN gave Mary a private route to the office network.",
      "Windows · VPN · SSTP",
      "2 0",
    ],
    [
      "Windows troubleshooting",
      "A laptop could not reach other computers on its network.",
      "I compared the IP settings with working devices and corrected the laptop’s address.",
      "The laptop could communicate with its peers again.",
      "The employee could reconnect without a full Windows reinstall.",
      "Windows · IPv4 · ping",
      "4 2",
    ],
    [
      "PC hardware repair",
      "An office PC showed signs of a memory problem.",
      "I isolated the faulty memory, installed working modules and verified the total.",
      "The workstation had 8 GB of tested RAM.",
      "The repair kept working components in service.",
      "RAM · POST · Hardware diagnostics",
      "0 4",
    ],
    [
      "Day-one workstation setup",
      "A new employee arrived at an empty desk.",
      "I connected power, displays and peripherals, then prepared Windows and work applications.",
      "The desk had a connected workstation with the required software.",
      "The new hire had the equipment needed to start work.",
      "Windows · Displays · Peripherals",
      "0 4",
    ],
  ],
  pics = [
    [
      "portfolio-assets/project-01-1.webp",
      "portfolio-assets/project-01-2.webp",
    ],
    [
      "portfolio-assets/project-02-1.webp",
      "portfolio-assets/project-02-2.webp",
    ],
    [
      "portfolio-assets/project-03-1.webp",
      "portfolio-assets/project-03-2.webp",
    ],
    [
      "portfolio-assets/project-04-1.webp",
      "portfolio-assets/project-04-2.webp",
    ],
    [
      "portfolio-assets/project-05-1.webp",
      "portfolio-assets/project-05-2.webp",
    ],
    [
      "portfolio-assets/project-06-1.webp",
      "portfolio-assets/project-06-2.webp",
    ],
    [
      "portfolio-assets/project-07-1.webp",
      "portfolio-assets/project-07-2.webp",
    ],
    [
      "portfolio-assets/project-08-1.webp",
      "portfolio-assets/project-08-2.webp",
    ],
    [
      "portfolio-assets/project-09-1.webp",
      "portfolio-assets/project-09-2.webp",
    ],
    [
      "portfolio-assets/project-10-1.webp",
      "portfolio-assets/project-10-2.webp",
    ],
    [
      "portfolio-assets/project-11-1.webp",
      "portfolio-assets/project-11-2.webp",
    ],
    [
      "portfolio-assets/project-12-1.webp",
      "portfolio-assets/project-12-2.webp",
    ],
    [
      "portfolio-assets/project-13-1.webp",
      "portfolio-assets/project-13-2.webp",
    ],
    [
      "portfolio-assets/project-14-1.webp",
      "portfolio-assets/project-14-2.webp",
    ],
    [
      "portfolio-assets/project-15-1.webp",
      "portfolio-assets/project-15-2.webp",
    ],
    [
      "portfolio-assets/project-16-1.webp",
      "portfolio-assets/project-16-2.webp",
    ],
  ],
  drive = (i) => "https://drive.google.com/file/d/" + ids[i] + "/view",
  order = [3, 8, 11, 14, 7, 5, 15, 13, 9, 10, 12, 1, 2, 0, 6, 4];
document.querySelectorAll(".resume").forEach((a) => {
  a.href = "portfolio-assets/Liliane_Konissi_Resume.pdf";
  a.download = "Liliane_Konissi_Resume.pdf";
});
$("aPlus").href = drive(16);
$("google").href = drive(17);
document.querySelectorAll('a[href^="https"]').forEach((a) => {
  a.target = "_blank";
  a.rel = "noopener noreferrer";
});
function ext(url, label, cl = "") {
  return `<a class="${cl}" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
}
function theme(d) {
  document.body.classList.toggle("dark", d);
  $("theme").textContent = d ? "☀" : "☾";
}
try {
  theme(localStorage.lkTheme === "dark");
} catch {}
$("theme").onclick = () => {
  theme(!document.body.classList.contains("dark"));
  try {
    localStorage.lkTheme = document.body.classList.contains("dark")
      ? "dark"
      : "light";
  } catch {}
};
let viewer = $("viewer");
viewer.onclose = () => {
  $("media").innerHTML = "";
};
$("play").onclick = () => {
  $("caption").textContent = "Meet Liliane · Silent video with captions";
  $("media").innerHTML =
    '<video src="portfolio-assets/intro.mp4" controls autoplay muted playsinline></video>';
  viewer.showModal();
};
function preview(i, j = 0) {
  $("caption").textContent = data[i][0] + " · " + (j + 1) + " / 2";
  $("media").innerHTML =
    `<a href="${pics[i][j]}" download="project-${i}-${j}.webp" hidden></a><img src="${pics[i][j]}" alt="${data[i][0]} walkthrough page ${j + 1}" onclick="this.classList.toggle('zoom')"><div class="actions"><button onclick="preview(${i},${1 - j})">${j ? "← Previous screenshot" : "Next screenshot →"}</button>${ext(drive(i), "Full project")}</div>`;
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}
const paths = [
  "M4 5h16v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4z M12 6v2m0 3v2m0 3v2",
  "M9 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8 M2 20v-2q7-8 14 0v2z M16 5q6 3 0 6m1 3q5 2 5 6h-3",
  "M9 2h6v6H9z M12 8v4H5v4m7-4h7v4 M2 16h6v6H2z M16 16h6v6h-6z",
  "M12 2L3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6",
  "M2 4h20v14H2z M12 18v4m-5 0h10",
  "M3 6l6 6-6 6m9 0h9",
  "M6 19a5 5 0 0 1-1-10 7 7 0 0 1 14 1 4.5 4.5 0 0 1 0 9z",
];
function icon(k, size = 23) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
}
const features = [
  [
    3,
    0,
    "9 tickets",
    "6 outcomes",
    "ServiceNow · Help desk",
    "Which ticket comes first?",
    "I escalated a possible website breach, restored a spreadsheet and left clear ownership for three open tickets.",
  ],
  [
    8,
    1,
    "4 accounts",
    "2 shifts",
    "Active Directory · Onboarding",
    "Giving new hires the right access",
    "I created personal sign-ins, limited folder access by shift and set an end date for temporary access.",
  ],
  [
    11,
    2,
    "ISP route",
    "verified",
    "Networking · Connectivity",
    "Restoring the route to the internet",
    "I corrected a workstation’s default gateway and verified the route to the provider with two separate tests.",
  ],
];
$("featuredCards").innerHTML = features
  .map(
    ([i, k, n, v, t, title, desc]) =>
      `<article class="card"><button class="flag" aria-label="Preview ${title}" onclick="preview(${i})">${icon(k, 30)}<strong>${n} <span>· ${v}</span></strong></button><div class="tag">${t}</div><h3>${title}</h3><p>${desc}</p><div class="actions"><button onclick="study(${i})">Read case study →</button><button onclick="preview(${i})">Screenshots</button></div></article>`,
  )
  .join("");
function study(i) {
  const [title, problem, action, result, value, tools] = data[i];
  $("caption").textContent = title;
  $("media").innerHTML =
    `<div class="casebody"><div class="tag">Training project · ${tools}</div><br><h3>The problem</h3><p>${problem}</p><h3>What I did</h3><p>${action}</p><h3>Result</h3><p class="result">${result}</p><h3>Business value</h3><p>${value}</p><div class="actions">${ext(drive(i), "View full project", "btn primary")}<button onclick="preview(${i})">View screenshots</button></div><div class="foot"><button onclick="copyLink(this,${i})">Copy project link</button><button onclick="poster(${i})">Save story card ↓</button>${ext("https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(drive(i)), "Share on LinkedIn")}</div></div>`;
  viewer.showModal();
  viewer.scrollTop = 0;
}
const skills = [
  ["Help desk", "ServiceNow, incident management"],
  ["User management", "Active Directory, Group Policy"],
  ["Networking", "TCP/IP, DNS, DHCP, Wi-Fi"],
  ["Cybersecurity", "BitLocker, firewall, Defender"],
  ["Operating systems", "Windows, Linux"],
  ["Automation", "PowerShell, Bash"],
  ["Cloud", "Microsoft Azure, Hyper-V"],
];
skills.forEach(([name, tools], i) => {
  $("category").add(new Option(name, i));
  $("skillList").innerHTML +=
    `<button onclick="filterBy('${i}')"><span>↘</span>${name}<small>${tools}</small></button>`;
});
const groups = [
  ["All 16 projects", order],
  ["Support & systems", [3, 8, 13, 15]],
  ["Network & security", [11, 7, 5, 12, 4]],
  ["Devices & recovery", [14, 0, 1, 6]],
  ["Cloud & command line", [9, 10, 2]],
];
const toolIds = [3, 3, 6, 0, 3, 3, 4, 2, 1, 5, 5, 2, 2, 4, 4, 4],
  labels = [
    "Mobile devices",
    "Data recovery",
    "Cloud infrastructure",
    "Help desk & ticketing",
    "Endpoint security",
    "Cybersecurity",
    "Office printing",
    "Networking",
    "Active Directory",
    "Linux administration",
    "IT automation",
    "Networking",
    "Remote support",
    "Windows administration",
    "Hardware support",
    "Desktop support",
  ];
const outcomes = [
  "Remote erase confirmed",
  "Two image versions recovered",
  "Azure server running and file share active",
  "Six outcomes and three follow-ups",
  "System drive encrypted",
  "Suspicious messages removed",
  "Shared HP printer set as default",
  "Wired and wireless access configured",
  "Four individual accounts created",
  "File ownership and SSH access verified",
  "Three virtual machines in one run",
  "Provider’s router replied after the fix",
  "SalesVPN connection confirmed",
  "Local communication restored",
  "8 GB of working RAM verified",
  "Workstation ready for onboarding",
];
let active = 0;
$("groups").innerHTML = groups
  .map(([t], k) => `<button onclick="choose(${k},false)">${t}</button>`)
  .join("");
function choose(k, scroll = true) {
  active = k;
  $("category").value = "";
  $("search").value = "";
  render();
  if (scroll) $("projects").scrollIntoView();
}
function filterBy(cat = "") {
  active = 0;
  $("category").value = cat;
  $("search").value = "";
  render();
  $("projects").scrollIntoView();
}
function render() {
  let s = $("search").value.toLowerCase().trim(),
    cat = $("category").value;
  document
    .querySelectorAll("#groups button")
    .forEach((b, i) =>
      b.setAttribute("aria-pressed", i === active && !cat && !s),
    );
  let show = order.filter(
    (i) =>
      groups[active][1].includes(i) &&
      (!cat || data[i][6].split(" ").includes(cat)) &&
      [...data[i], labels[i], outcomes[i]].join(" ").toLowerCase().includes(s),
  );
  $("count").textContent = show.length
    ? "Showing " + show.length + " of 16 projects"
    : "No matches. Clear the filters to see all projects.";
  $("cards").innerHTML = show
    .map(
      (i) =>
        `<article class="card"><div class="caseTop">${String(order.indexOf(i) + 1).padStart(2, "0")} / 16 <span class="icon">${icon(toolIds[i])}</span></div><div class="tag">${labels[i]}</div><h3>${data[i][0]}</h3><p>${data[i][1]} ${data[i][2]}</p><div class="result">✓ &nbsp;${outcomes[i]}</div><div class="tools">${data[
          i
        ][5]
          .split(" · ")
          .map((x) => "<span>" + x + "</span>")
          .join(
            "",
          )}</div><div class="actions"><button onclick="study(${i})">View case study →</button>${ext(drive(i), "Open PDF")}</div></article>`,
    )
    .join("");
}
async function copyLink(btn, i) {
  try {
    await navigator.clipboard.writeText(drive(i));
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = "Copy project link"), 2000);
  } catch {
    prompt("Copy this project link", drive(i));
  }
}
$("search").oninput = render;
$("category").onchange = () => {
  active = 0;
  render();
};
$("reset").onclick = () => filterBy();
render();
const qs = [
  [
    11,
    "“Wi-Fi is connected, but I can’t get online.” Which of these checks comes first?",
    [
      "Reinstall Windows",
      "Check the IP configuration",
      "Replace the computer",
      "Reset the password",
    ],
    1,
    "Check the address, gateway and DNS settings. I test the local connection before looking farther upstream.",
  ],
  [
    3,
    "A website has unauthorized changes. A file is missing. A user needs an IP address. Which comes first?",
    [
      "The missing file",
      "The IP address",
      "The possible website breach",
      "The oldest request, regardless of impact",
    ],
    2,
    "The website could affect many users. I document the report and escalate it through the incident process.",
  ],
  [
    8,
    "A contractor leaves in three months. How do you limit sign-in after that date?",
    [
      "Set an account expiration date",
      "Hide the user from the address book",
      "Set a desktop reminder only",
      "Change the display name",
    ],
    0,
    "Account expiration enforces the agreed end date. I verify the date and follow the offboarding process.",
  ],
  [
    14,
    "A desktop beeps and has no display. What do you do first?",
    [
      "Buy new memory",
      "Replace the motherboard",
      "Reinstall the operating system",
      "Check the beep pattern against the manufacturer’s guide",
    ],
    3,
    "Codes vary by model. The pattern helps narrow down which hardware to test.",
  ],
  [
    1,
    "An employee needs yesterday’s version of a file. How do you check the recovery?",
    [
      "Look for any file with that name",
      "Verify the version and open the restored copy with the employee",
      "Check only the backup schedule",
      "Restart the computer",
    ],
    1,
    "A matching name is only the first clue. I check the time and contents before closing the ticket.",
  ],
];
let q = 0,
  points = 0,
  form = $("ticket");
function ask() {
  $("shareScore").hidden = true;
  $("progress").value = q;
  $("score").textContent =
    "Ticket " + (q + 1) + " of 5 · " + points + " correct";
  let [i, title, choices, answer, reason] = qs[q];
  form.innerHTML =
    "<h3>" +
    title +
    "</h3>" +
    choices
      .map(
        (c, k) =>
          `<label><input required type=radio name=choice value=${k}>${c}</label>`,
      )
      .join("") +
    '<button class="btn">Submit answer</button>';
  form.onsubmit = (e) => {
    e.preventDefault();
    let ok = Number(new FormData(form).get("choice")) === answer;
    points += Number(ok);
    $("progress").value = q + 1;
    $("shareScore").hidden = q !== 4;
    $("score").textContent =
      (q === 4 ? "Final score" : "Score") + " · " + points + " / " + (q + 1);
    form.innerHTML = `<div role="status"><h3>${ok ? "Correct!" : "Best answer"} &nbsp; ${choices[answer]}</h3><p>${reason}</p></div>${ext(drive(i), data[i][0])}<br><button class="btn" type=button>${q === 4 ? "Play again" : "Next ticket →"}</button>`;
    form.querySelector("button").onclick = () => {
      q++;
      if (q === 5) {
        q = 0;
        points = 0;
      }
      ask();
    };
  };
}
ask();
$("steps").innerHTML = [
  [
    "Listen",
    "Ask what the employee was trying to do, when it stopped working and who else is affected.",
  ],
  [
    "Investigate",
    "Reproduce the issue and compare the affected device with a working one.",
  ],
  [
    "Resolve",
    "Start with the simplest appropriate fix. Change one thing at a time.",
  ],
  [
    "Verify",
    "Repeat the original task with the employee and confirm it works.",
  ],
  [
    "Document",
    "Record the symptoms, tests, changes and outcome. Name the owner of any follow-up.",
  ],
  [
    "Prevent",
    "Look for repeat issues and share a fix or update the setup instructions.",
  ],
]
  .map(
    ([t, d], i) =>
      `<div class="step"><h3><span class="num">0${i + 1}</span>${t}</h3><p>${d}</p></div>`,
  )
  .join("");
function hosted() {
  return (
    /^https?:$/.test(location.protocol) &&
    !["localhost", "127.0.0.1"].includes(location.hostname)
  );
}
async function challengeCopy(btn) {
  let msg =
    "I scored " +
    points +
    "/5 on Liliane Konissi’s IT support challenge. A website changed without permission, a spreadsheet disappeared and a user needs an IP address. Which ticket would you take first, and why? " +
    (hosted()
      ? location.href.split("#")[0] + "#challenge"
      : "See the ServiceNow walkthrough " + drive(3));
  try {
    await navigator.clipboard.writeText(msg);
    btn.textContent = "Copied ✓";
    setTimeout(() => (btn.textContent = "Copy challenge"), 2200);
  } catch {
    prompt("Copy your challenge", msg);
  }
}
async function poster(i) {
  const quiz = i < 0,
    c = document.createElement("canvas"),
    x = c.getContext("2d");
  c.width = 1080;
  c.height = 1350;
  const box = (a, b, w, h, col, r = 0) => {
    x.fillStyle = col;
    x.beginPath();
    x.roundRect(a, b, w, h, r);
    x.fill();
  };
  const white = "#fff",
    lime = "#21dcc2",
    navy = "#0d283a",
    sky = "#c4ddff";
  box(0, 0, 1080, 1350, navy);
  box(0, 0, 1080, 15, lime);
  await document.fonts.ready;
  function write(t, top, size, color = white, width = 930, left = 72) {
    x.font = "700 " + size + "px M, Arial";
    x.fillStyle = color;
    x.textBaseline = "top";
    let curr = "";
    for (let w of t.split(" ")) {
      if (curr && x.measureText(curr + " " + w).width > width) {
        x.fillText(curr, left, top);
        top += size * 1.26;
        curr = "";
      }
      curr += (curr ? " " : "") + w;
    }
    x.fillText(curr, left, top);
    return top + size * 1.26;
  }
  write("LILIANE KONISSI     /     IT SUPPORT", 70, 29, lime);
  box(72, 145, 936, 2, "#456089");
  if (quiz) {
    write("Help desk challenge", 195, 56);
    write(
      i === -2 ? "Your turn." : points + " / 5",
      280,
      i === -2 ? 119 : 152,
      lime,
    );
    write("Which ticket comes first?", 528, 62);
    [
      "A website changed without permission.",
      "An employee lost a spreadsheet.",
      "A user needs an IP address.",
    ].forEach((v, n) => {
      box(72, 650 + n * 115, 935, 94, "#183860", 17);
      write("0" + (n + 1), 677 + n * 115, 32, lime);
      write(v, 677 + n * 115, 34, white, 830, 155);
    });
  } else {
    const [name, problem, action, result, value] = data[i];
    let y = write(name.toUpperCase() + "    /    SIMULATION", 194, 27, sky);
    y = write(problem, y + 34, 56) + 42;
    for (let [title, txt] of [
      ["WHAT I DID", action],
      ["RESULT", result],
      ["WHY IT MATTERS", value],
    ]) {
      y = write(title, y, 25, lime);
      y = write(txt, y + 12, 36, white) + 37;
    }
  }
  box(60, 1090, 960, 206, "#153660", 24);
  let qr = document.querySelector(".qr");
  await qr.decode();
  x.drawImage(qr, 813, 1108, 170, 170);
  write(
    quiz ? "What would you do first?" : "Explore 16 IT projects",
    1134,
    43,
    white,
    690,
    100,
  );
  write("Scan for the project walkthroughs →", 1212, 31, sky, 702, 100);
  const name = quiz
    ? "IT_Challenge_" + points + "_of_5"
    : data[i][0].replaceAll(" ", "_");
  let link = document.createElement("a");
  link.href = c.toDataURL("image/png");
  link.download = "Liliane_Konissi_" + name + ".png";
  link.click();
}
