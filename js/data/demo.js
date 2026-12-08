/* Practical demonstration jobs, based on the NSDA ITSS L3 demo job sheets in this repo. */
window.DEMO_JOBS = [
  {
    id: "j11", code: "Job 1.1", icon: "📝", title: "Word processing: CV, Business Invoice, Infographic CV",
    unit: "SU-ICT-02 Use Office Application Software", minutes: 40,
    pdf: "Demo_ITSS_L3_Job-1.1.pdf",
    summary: "You will get ONE of three Word jobs. Exact paper size, margins, fonts and sizes are what the assessor checks first.",
    bn: "মাপ (margin, font size, picture size) হুবহু মিলাতে হবে — এটাই নম্বর।",
    tasks: [
      { title: "Before you start (every Word job)", steps: [
        "Create your own folder on Desktop or D: (e.g. D:\\Md Biplob) and save there from the first minute: Ctrl+S.",
        "File name exactly as asked, e.g. <b>Md Biplob_Business Invoice</b>.",
        "Layout → Size → <b>A4</b>. Layout → Orientation → Portrait.",
        "Layout → Margins → <b>Custom Margins</b> → type Top/Bottom/Left/Right exactly.",
        "Set the font first (Home → Font), then type. Check sizes with the font size box."
      ]},
      { title: "Job 1: CV as per sample", steps: [
        "Margins: Top 0.5\", Bottom 0.5\", Left 0.7\", Right 0.5\".",
        "Font: Times New Roman. Title 15, subtitles 13, everything else 12.",
        "Type your name and email at the sample's position. Insert → Pictures → This Device for the photo.",
        "Photo: right-click → Wrap Text → Square / In Front of Text, then place it top-right as in the sample.",
        "Use Insert → Table (no borders) for neat two-column details if the sample needs alignment."
      ]},
      { title: "Job 2: Business Invoice", steps: [
        "A4, Portrait, all margins 1\". Font Arial.",
        "Insert → Header → Blank: company title. Insert → Footer: phone and address.",
        "Title 26, subtitle 16, rest 12. All titles and subtitles <b>Bold</b> (Ctrl+B).",
        "Logo: Insert → Pictures, then Picture Format → Size: Height 0.9\" and Width 0.9\" (untick Lock aspect ratio if needed via the Size dialog).",
        "Header/footer line 4.5 pt: click in header → Home → Borders ▾ → Borders and Shading → Width <b>4 ½ pt</b> → Apply to Paragraph → click the bottom border (for footer use top border).",
        "Item table: Insert → Table. Use Layout → Formula (=SUM(ABOVE)) for totals if needed."
      ]},
      { title: "Job 3: Infographic CV", steps: [
        "A4 Portrait. Margins Top 1\", Bottom 1\", <b>Left 0\"</b>, Right 1\" (Word may warn about margins: click Ignore).",
        "Font Arial. Title 24, subtitle 22, rest 12. Titles bold.",
        "Layout → Columns → More Columns → 2 columns → untick 'Equal column width' → Col 1 width <b>3.21\"</b>, Col 2 width <b>4\"</b>.",
        "Insert → Shapes → Rectangle in left column. Shape Format → Size: Height <b>10.86\"</b>, Width <b>3.21\"</b>.",
        "Shape Fill → More Fill Colors → Custom → Hex: <b>#EBF5D7</b>. Shape Outline → No Outline. Wrap Text → Behind Text.",
        "Picture: Picture Format → Size 2.47\" × 2.47\". Crop → Crop to Shape → Oval for a round photo.",
        "Use SmartArt or icons (Insert → Icons) for skills to make it look 'infographic'."
      ]}
    ],
    checks: ["File saved with correct name in own folder", "Paper size, orientation and margins exact", "Fonts and sizes exact; titles bold", "Header/footer content and line thickness", "Picture/logo/shape sizes exact", "Layout close to the sample", "Finished within time"],
    mistakes: ["Forgetting to save until the end (power cut = zero)", "Using Letter size instead of A4", "Picture size changed with mouse drag instead of typing exact size", "Typing first and fixing the font later (misses some text)"]
  },
  {
    id: "j12", code: "Job 1.2", icon: "📊", title: "Spreadsheet: Cash Memo, Tabulation, Salary, Wage & Mark Sheet",
    unit: "SU-ICT-02 Use Office Application Software", minutes: 40,
    pdf: "Demo_ITSS-L3_Job-1.2.pdf",
    summary: "The assessor will CHANGE quantity, price or basic salary to test your formulas. Never type a calculated number by hand.",
    bn: "হাতে হিসাব করে সংখ্যা বসাবেন না — সব জায়গায় সূত্র। Assessor মান বদলে দেখবে।",
    tasks: [
      { title: "Practice 1: Dynamic Cash Memo", steps: [
        "Layout: items in rows 5–9, columns C = Unit Price, D = Quantity, E = Item wise Total.",
        "Item total (E5, then drag down): <code>=C5*D5</code>",
        "Total Price (E10): <code>=SUM(E5:E9)</code>",
        "Discount (E11): <code>=IF(E10>3000,E10*7%,IF(E10>1000,E10*5%,0))</code> (check the bigger limit first!)",
        "Total after discount (E12): <code>=E10-E11</code>",
        "Total VAT 5% (E13): <code>=E12*5%</code>",
        "Net Price (E14): <code>=E12+E13</code>",
        "Date cell: <code>=TODAY()</code>. Add borders, merge & center the shop name, Seller Signature at bottom."
      ]},
      { title: "Practice 2: Tabulation Sheet (pass mark 33)", steps: [
        "Columns: A ID, B Bangla, C English, D Math, E Total, F Average, G GPA, H Rank. Data rows 4–13.",
        "Total only if passed all 3 (E4): <code>=IF(COUNTIF(B4:D4,\">=33\")=3,SUM(B4:D4),\"Fail\")</code>",
        "Average (F4): <code>=IF(E4=\"Fail\",\"Fail\",AVERAGE(B4:D4))</code>",
        "GPA (G4): <code>=IF(E4=\"Fail\",\"Fail\",IF(F4>=80,5,IF(F4>=70,4,IF(F4>=60,3.5,IF(F4>=50,3,IF(F4>=40,2,1))))))</code>",
        "Rank (H4): <code>=IF(E4=\"Fail\",\"\",RANK(E4,$E$4:$E$13,0))</code>",
        "Select E4:H4 and double-click the fill handle to copy down."
      ]},
      { title: "Practice 3: Salary Sheet", steps: [
        "Columns: C Basic, D House Rent, E Medical, F Education, G Provident Fund, H Gross, I Net. First data row 6.",
        "House rent (D6): <code>=C6*IF(C6>=50000,40%,IF(C6>=30000,50%,55%))</code>",
        "Medical (E6): <code>1500</code> · Education (F6): <code>750</code>",
        "Provident fund 10% (G6): <code>=C6*10%</code>",
        "Gross (H6): <code>=C6+D6+E6+F6</code>",
        "Net (I6): <code>=H6-G6</code>",
        "Format money cells: Home → Number → Comma Style. Add title rows (company, month, date) merged & centered."
      ]},
      { title: "Practice 4: Wage Sheet", steps: [
        "Put rates in cells so they can change: C2 = 250 (hourly), C3 = 500 (overtime), C4 = 8 (normal hours), C5 = working days per month (ask the assessor; write your assumption).",
        "Overtime hours (D8): <code>=MAX(C8-$C$4,0)</code>",
        "Amount (E8): <code>=MIN(C8,$C$4)*$C$2+D8*$C$3</code>",
        "Monthly income (F8): <code>=E8*$C$5</code>",
        "Income tax (G8): <code>=IF(F8>=32000,F8*15%,IF(F8>=12000,F8*10%,0))</code>",
        "Payment (H8): <code>=F8-G8</code>",
        "If the sheet gives working hours for the whole month, set C5 = 1. Say your assumption clearly to the assessor."
      ]},
      { title: "Practice 5: Mark Sheet findings (marks in E4:E12)", steps: [
        "Total <code>=SUM(E4:E12)</code> · Max <code>=MAX(E4:E12)</code> · Lowest <code>=MIN(E4:E12)</code>",
        "3rd highest <code>=LARGE(E4:E12,3)</code> · 2nd lowest <code>=SMALL(E4:E12,2)</code>",
        "Most frequent <code>=MODE(E4:E12)</code> · Average <code>=AVERAGE(E4:E12)</code> · Round 2 digits <code>=ROUND(AVERAGE(E4:E12),2)</code>",
        "Number of students <code>=COUNT(E4:E12)</code>",
        "Section A total <code>=SUMIF(D4:D12,\"A\",E4:E12)</code>",
        "Male average <code>=AVERAGEIF(C4:C12,\"Male\",E4:E12)</code> · Female average <code>=AVERAGEIF(C4:C12,\"Female\",E4:E12)</code>",
        "Pass/Fail (F4, copy down): <code>=IF(E4>=33,\"Passed\",\"Failed\")</code>"
      ]},
      { title: "Charts and printing (often asked)", steps: [
        "Select data → Insert → Chart (Pie / Column / Line / Bar) → add Chart Title and Data Labels.",
        "File → Print → choose printer, Fit Sheet on One Page, Landscape if wide → Print Preview."
      ]}
    ],
    checks: ["Formulas everywhere (assessor changes values)", "Correct nested IF logic and order", "Absolute references ($) where copying", "Proper formatting: borders, merged title, number format", "Saved with correct file name", "Chart/print preview if asked"],
    mistakes: ["Typing results by hand", "Checking >1000 before >3000 in nested IF (always gives 5%)", "Forgetting $ in RANK range", "Using text \"33\" instead of number in conditions"]
  },
  {
    id: "j13", code: "Job 1.3", icon: "🎞️", title: "Presentation: equation, infographic, chart, video, animation",
    unit: "SU-ICT-02 Use Office Application Software", minutes: 30,
    pdf: "Demo_ITSS_L3_Job-1.3.pdf",
    summary: "Slide 1 name + registration number; titles Arial 26 bold, body 21. Then equation, SmartArt infographic, chart, video and a Thank You slide with animation.",
    tasks: [
      { title: "Set fonts once (saves time)", steps: [
        "View → Slide Master → select the top master → title placeholder Arial 26 Bold, body text Arial 21 → Close Master View.",
        "Save immediately as <b>Your Name_My Presentation</b>."
      ]},
      { title: "Slides step by step", steps: [
        "Slide 1: full name and registration number (Title Slide layout).",
        "Picture slide: Insert → Pictures. Caption: Insert → Text Box under the picture.",
        "Animation: select title or picture → Animations → e.g. Fly In / Zoom. Use Animation Pane to order.",
        "Equation: Insert → Equation (Alt+=). For the determinant use Equation → Matrix → 3×3 with bracket |…|. For cone area use Radical (√) and Script (h²). π from Symbols.",
        "Infographic: Insert → SmartArt (Process / Cycle / Hierarchy) to copy the sample, then change colors via SmartArt Design.",
        "Chart: Insert → Chart → Pie / Column / Funnel → type the data in the Excel window → add Data Labels.",
        "Video: Insert → Video → This Device. Caption: add a text box under the video (or Playback → Insert Captions with a .vtt file).",
        "Last slide: 'Thank You' size 26 + animation.",
        "Theme on slide 1 only: right-click a theme in Design → <b>Apply to Selected Slides</b>."
      ]},
      { title: "Showing the slide show", steps: [
        "F5 = from beginning, Shift+F5 = from current slide. Ctrl+Home goes to first slide while editing.",
        "Auto play: Transitions → tick 'After' 00:03 → Apply To All. Slide Show → Set Up Slide Show → <b>Browsed at a kiosk</b> → OK → F5. (Or save as .ppsx.)"
      ]}
    ],
    checks: ["File name correct", "Font sizes and bold titles", "Equation built with Equation tool (not typed image)", "SmartArt infographic matches sample", "Correct chart type with data", "Animations on required objects", "Smooth slide show / auto play"],
    mistakes: ["Theme applied to all slides when asked for slide 1 only", "Typing the equation as plain text", "Forgetting the caption on picture/video"]
  },
  {
    id: "j2", code: "Job 2", icon: "🛠️", title: "Disassemble & assemble a desktop PC",
    unit: "OU-ICT-ITSS-02 Perform PC Assembling", minutes: 60,
    pdf: "Demo ITSS-L3_Job-2to4.pdf",
    summary: "Safety first, then remove parts in order, write the technical specification of every part, reassemble, get permission, power on.",
    bn: "PPE পরুন, পাওয়ার খুলুন, wrist band লাগান — assessor সবার আগে এটা দেখে।",
    ppe: ["Anti-static wrist band", "Anti-static mat", "Rubber shoe", "Hand gloves", "Apron", "Eye protective glass", "Ergonomic chair"],
    tasks: [
      { title: "Prepare (OSH)", steps: [
        "Wear PPE: apron, rubber shoes, anti-static wrist band (clip to bare metal of chassis). Use anti-static mat.",
        "Shut down, switch off the wall socket, <b>unplug the power cable</b>, press the power button 5 s to drain.",
        "Collect tools: star (Phillips) & flat screwdriver, thermal paste, small tray for screws, blower/brush, paper & pen.",
        "Tell the assessor: \"I have isolated the PC from power and I am wearing ESD protection.\""
      ]},
      { title: "Disassemble (reverse order)", steps: [
        "Remove side panel screws, slide panel off.",
        "Disconnect cables: 24-pin ATX, 4/8-pin CPU (EPS), SATA data & power, front panel, fan headers. Take a photo or note positions first.",
        "Optical Disk Drive (ODD): remove screws, slide out front.",
        "HDD/SSD: remove from bay. M.2/NVMe: remove the small screw, lift at 30°.",
        "RAM: push both side clips outward, lift straight up. Hold by edges.",
        "CPU cooler: unplug fan, loosen screws diagonally (or turn push-pins), twist gently to break the paste.",
        "Processor: lift retention lever, lift CPU straight up holding edges; never touch pins/pads.",
        "Power Supply Unit: 4 screws at the back, slide out.",
        "Motherboard: remove I/O cables and standoff screws, lift out by edges."
      ]},
      { title: "Write the technical specification", steps: [
        "Motherboard: brand & model, socket (e.g. LGA1700 / AM4), chipset, RAM slots & type, form factor (ATX/mATX).",
        "Processor: brand, model (e.g. Core i5-12400), speed GHz, cores/threads, socket.",
        "RAM: type (DDR4/DDR5), capacity (8 GB), speed (3200 MHz), number of modules.",
        "Storage: type (HDD/SATA SSD/NVMe M.2), capacity, interface, RPM for HDD.",
        "ODD: DVD-RW, SATA. PSU: brand, wattage (e.g. 450 W), connectors, 80+ rating.",
        "Show the sheet to the assessor."
      ]},
      { title: "Assemble", steps: [
        "Install I/O shield and standoffs, fix the motherboard (all screws, not over-tight).",
        "CPU: match the golden triangle / notch, drop it in with zero force, close the lever.",
        "Clean old paste (alcohol + tissue), apply a <b>pea-sized dot</b> of new thermal paste, fix the cooler, connect CPU_FAN header.",
        "RAM: align the notch, press until both clips click (use dual-channel slots A2/B2 as manual says).",
        "Storage & ODD into bays; SATA data to motherboard, SATA power from PSU. NVMe into M.2 slot + screw.",
        "Fix PSU; connect 24-pin ATX and 4/8-pin CPU power.",
        "Front panel: Power SW, Reset SW, HDD LED +/−, Power LED +/− (check the manual printed on board), USB and audio headers.",
        "Check no loose screws, tidy cables. <b>Show to the assessor and take permission</b> before power on.",
        "Connect monitor, keyboard, mouse, power. Power on gently. Enter BIOS (Del/F2) to confirm CPU, RAM, disks are detected."
      ]},
      { title: "Finish", steps: [
        "Shut down, close the case, clean the table, return tools to their place.",
        "Report: \"Assembly complete, POST successful, all devices detected in BIOS.\""
      ]}
    ],
    checks: ["PPE worn and power isolated before touching", "ESD precautions throughout", "Correct removal/installation order and no force", "Spec sheet complete and accurate", "Thermal paste correct amount", "Cables correct, front panel working", "Asked permission before power on", "PC boots and BIOS detects hardware", "Tools stored, workplace cleaned"],
    mistakes: ["Touching parts without wrist band", "Too much thermal paste", "Forgetting CPU 4/8-pin power (no display)", "RAM not fully seated (beeps)", "Powering on without permission"]
  },
  {
    id: "j3", code: "Job 3", icon: "💿", title: "Install OS, application & utility software, OS backup & recovery",
    unit: "OU-ICT-ITSS-03, 05, 06", minutes: 90,
    pdf: "Demo ITSS-L3_Job-2to4.pdf",
    summary: "Bootable USB → BIOS boot menu → delete partitions → 4 partitions → install → desktop icons → shrink/extend → driver → NSDA admin user → software → system image backup and recovery.",
    bn: "প্রতিটি ধাপ শেষ করে assessor কে দেখান (বিশেষ করে partition delete)।",
    tasks: [
      { title: "1. Bootable / multi-boot USB", steps: [
        "Use <b>Rufus</b>: select USB, select Windows ISO, Partition scheme <b>GPT</b> (UEFI) or <b>MBR</b> (Legacy) → Start.",
        "For a USB that boots both MBR & GPT systems use <b>Ventoy</b>: install Ventoy to the USB, then just copy ISO files onto it (supports UEFI and Legacy).",
        "Media Creation Tool is another official option."
      ]},
      { title: "2. BIOS/UEFI boot setup", steps: [
        "Restart → press Del/F2 for BIOS setup (or F12/F11/Esc for the one-time boot menu).",
        "Boot tab → set USB as 1st boot device. GPT disk → UEFI mode; MBR → Legacy/CSM.",
        "Save & Exit (F10)."
      ]},
      { title: "3. Install Windows 10/11", steps: [
        "Language → Install now → (skip key: I don't have a product key) → choose edition → Custom install.",
        "<b>Delete all partitions</b> (select each → Delete) → show the assessor the Unallocated space.",
        "Create <b>4 partitions</b>: select Unallocated → New → size in MB (e.g. 60000) → Apply. Repeat. Windows also adds small System/MSR/Recovery partitions: that's normal, explain it.",
        "Select the first primary partition → Next → wait for install and OOBE.",
        "Windows 11 offline local account: at network screen press Shift+F10 → <code>oobe\\bypassnro</code> (older builds) or follow the 'I don't have internet' option."
      ]},
      { title: "4. Desktop, partitions, driver, user", steps: [
        "Desktop icons: Settings → Personalization → Themes → <b>Desktop icon settings</b> → tick Computer (This PC), User's Files, Network, Recycle Bin, Control Panel → OK.",
        "Shrink & new drive: Win+R → <code>diskmgmt.msc</code> → right-click a drive → <b>Shrink Volume</b> → amount → right-click Unallocated → <b>New Simple Volume</b> → letter → NTFS quick format. (To extend: right-click drive left of unallocated → Extend Volume.)",
        "Graphics driver: Device Manager (<code>devmgmt.msc</code>) → Display adapters → Update driver, or install from Intel/AMD/NVIDIA or the PC vendor site.",
        "Admin user NSDA: Settings → Accounts → Other users → Add account → \"I don't have this person's sign-in information\" → Add a user without a Microsoft account → NSDA + password → then Change account type → Administrator.",
        "CMD way (Run as administrator): <code>net user NSDA Nsda@123 /add</code> then <code>net localgroup administrators NSDA /add</code>"
      ]},
      { title: "5. Application & utility software", steps: [
        "MS Office: run setup (or Office Deployment Tool) → install Word, Excel, PowerPoint, Outlook → open each once to check.",
        "Bijoy Bayanno 52: run setup → install. Bangla Unicode fonts (Nikosh, SolaimanLipi, Kalpurush): right-click font → <b>Install for all users</b>.",
        "Google Chrome, Adobe Acrobat Reader, Antivirus (e.g. Kaspersky/Avast/Defender), WinZip or 7-Zip.",
        "After each install: open it and test (type Bangla in Word, open a PDF, zip a folder, update antivirus)."
      ]},
      { title: "6. OS backup (System Image)", steps: [
        "Control Panel → System and Security → <b>Backup and Restore (Windows 7)</b> → Create a system image → choose internal/external drive (e.g. E:) → include C: & system partitions → Start backup.",
        "CMD alternative: <code>wbadmin start backup -backupTarget:E: -include:C: -allCritical -quiet</code>",
        "Optional: Create a system repair disc / recovery drive."
      ]},
      { title: "7. Recovery when Windows won't boot", steps: [
        "Enter WinRE: Settings → Recovery → Advanced startup → Restart now, or Shift + Restart, or boot from Windows USB → Repair your computer (Windows fails to boot 3 times = auto WinRE).",
        "Troubleshoot → Advanced options → <b>System Image Recovery</b> → select the latest image → Next → Finish.",
        "Command Prompt option (WinRE → Command Prompt): <code>wbadmin get versions -backupTarget:E:</code> to list backups; boot repair: <code>bootrec /fixmbr</code>, <code>bootrec /fixboot</code>, <code>bootrec /rebuildbcd</code>, or <code>sfc /scannow /offbootdir=C:\\ /offwindir=C:\\Windows</code>.",
        "Show the restored, working Windows to the assessor, then shut down and clean the workplace."
      ]}
    ],
    checks: ["Correct boot media and BIOS boot order", "Partitions deleted and 4 created (shown to assessor)", "Windows installed and activated/working", "Desktop icons shown", "Shrink/extend volume done", "Graphics driver installed (no yellow !)", "NSDA admin user created", "All listed software installed and tested", "System image created and restored successfully", "Time managed (90 min)"],
    mistakes: ["Installing on the wrong partition", "Forgetting to show partition deletion", "Saving backup to the same C: drive", "Standard user instead of Administrator"]
  },
  {
    id: "j4", code: "Job 4", icon: "🌐", title: "Connect workstation to network & use internet",
    unit: "OU-ICT-ITSS-04 Perform Basic Networking; SU-ICT-03", minutes: 45,
    pdf: "Demo ITSS-L3_Job-2to4.pdf",
    summary: "Crimp a Cat6 cable (T568B), test it, connect, note IP details, set static IP, use shared files and printer, share a folder, tracert, nslookup, email with To/CC/BCC + attachment.",
    bn: "রঙের ক্রম মুখস্থ: সাদা-কমলা, কমলা, সাদা-সবুজ, নীল, সাদা-নীল, সবুজ, সাদা-বাদামী, বাদামী",
    ppe: ["Eye protective glass", "Rubber shoe", "Ergonomic chair"],
    tasks: [
      { title: "1–2. Make and test the cable", steps: [
        "Strip ~2 cm of jacket with the cutter/crimper (don't nick the wires). Untwist and straighten.",
        "Arrange <b>T568B</b>: W-Orange, Orange, W-Green, Blue, W-Blue, Green, W-Brown, Brown (clip facing down, pins facing you, pin 1 on the left).",
        "Cut evenly ~1.2 cm, push into RJ45 until copper reaches the end and jacket is inside the connector.",
        "Crimp firmly. Repeat the other end with T568B (straight-through).",
        "Cable tester: lights 1→8 must blink in the same order on both sides. Show the assessor."
      ]},
      { title: "3–5. Connect and configure IP", steps: [
        "Plug into the switch and the PC NIC; check link LED.",
        "CMD: <code>ipconfig /all</code> → write IPv4 address, Subnet mask, Default gateway, DNS servers (and MAC).",
        "Static IP: Win+R → <code>ncpa.cpl</code> → right-click Ethernet → Properties → Internet Protocol Version 4 → Properties → Use the following IP address → type the values you noted → OK.",
        "Test: <code>ping &lt;gateway&gt;</code>, <code>ping 8.8.8.8</code>, <code>ping google.com</code>."
      ]},
      { title: "6–8. Files, printer, sharing", steps: [
        "Turn on sharing: Control Panel → Network and Sharing Center → Change advanced sharing settings → Turn on <b>network discovery</b> and <b>file and printer sharing</b>.",
        "Collect files: Win+R → <code>\\\\&lt;assessor-IP&gt;</code> → open the shared folder → copy files to your folder.",
        "Shared printer: in the same \\\\IP window right-click the printer → Connect (or Settings → Printers & scanners → Add device / add by IP). Print a test page or your document.",
        "Share your folder: right-click folder → Properties → Sharing → <b>Advanced Sharing</b> → Share this folder → Permissions (Everyone: Read or as asked) → OK. Tell the assessor the path \\\\YOUR-PC\\Folder."
      ]},
      { title: "9–10. Route and DNS info", steps: [
        "<code>tracert google.com</code> and <code>tracert youtube.com</code> → explain each line is a router hop.",
        "<code>nslookup google.com 8.8.8.8</code> → shows Google DNS server (dns.google, 8.8.8.8) and Google's IP. Google DNS = 8.8.8.8 / 8.8.4.4."
      ]},
      { title: "11. Email to multiple users", steps: [
        "Open Gmail/Outlook → Compose. Fill <b>To</b>, <b>CC</b>, <b>BCC</b> (click Cc/Bcc to show) with several addresses separated by commas.",
        "Write a clear Subject and short polite body. Attach file (📎). Send and show the Sent folder."
      ]}
    ],
    checks: ["Correct colour order and solid crimp", "Cable passes test", "Accurate IP / mask / gateway / DNS noted", "Static IP set and connectivity tested", "Shared file copied and print done", "Folder shared correctly", "tracert and nslookup explained", "Email with Subject, To, CC, BCC and attachment sent"],
    mistakes: ["Wrong colour order or uneven wires", "Jacket not inside connector (weak crimp)", "Typing wrong gateway/DNS in static IP", "Network discovery off so share is invisible"]
  }
];

window.EXAM_DAY = {
  bring: ["NID / birth certificate (original + photocopy)", "Admit card / registration documents", "Passport-size photos", "RPL evidence: experience certificate, job letters, portfolio of your work (CV, sheets you made)", "Pen, pencil, eraser; wristwatch (no smartwatch)", "Water and a light snack"],
  tips: [
    "Arrive 30 minutes early. Greet the assessor politely (Assalamu Alaikum / Good morning) and introduce yourself.",
    "Read every job sheet fully before starting. Ask if something is unclear: asking is allowed and shows professionalism.",
    "Say what you are doing while you work (\"Now I am isolating the power…\"). Assessors mark what they see and hear.",
    "Safety first, every time: PPE, unplug, ESD wrist band. Missing safety can fail a job even if it works.",
    "Save files early and often with the exact name asked.",
    "In MCQ, answer all questions; there is no reason to leave blanks. Eliminate wrong options first.",
    "In viva, answer in 2-3 clear sentences: definition, example, why it matters. If you don't know, say so honestly and explain how you would find out.",
    "Clean the workplace and return tools at the end of each job."
  ]
};
