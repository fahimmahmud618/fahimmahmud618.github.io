// ============================================================
//  EDIT THIS PART: exam title, questions, trees and the Google link
//  (Everything below the line "APP LOGIC" can be left alone.)
// ============================================================
// Tree helpers: T("name", child, child...) = folder,  F("name") = file
const T = (n, ...c) => ({ n, c });
const F = (n) => ({ n, file: true });

// Easier knowledge-test questions, used by Set C and Set D
const EASY_VIVA = [
  "What does the pwd command do?",
  "What is the difference between ls and ls -a?",
  "Which command creates a new empty folder? Give an example.",
  "What does cd .. do?",
  "What will be the output of echo Hello World?",
  "Which command can be used to create a new empty file? Give an example.",
  "What is the difference between rm and rmdir?",
  "What does cd ~ do?",
  "What does the command cp a.txt b.txt do?",
  "How do you rename a file in Linux? Give an example.",
  "What extra information does ls -l show compared to ls?",
  "In nano, which keys do you press to save the file and to exit?",
  "What is the difference between > and >> when used with echo?",
  "What does cat notes.txt do?",
  "What does the first letter d mean in drwxr-xr-x?",
  "What do the letters r, w and x stand for in file permissions?",
  "What does chmod 755 script.sh mean?",
  "What does mkdir -p a/b/c do?",
  "What is the difference between an absolute path and a relative path?",
  "Why do we write #!/bin/bash at the top of a shell script?",
  "How do you store the value 10 in a variable named x in Bash, and how do you print it?",
  "What will be the output of the following?\n\na=5\necho $a",
  "Which command is used to take input from the user in a shell script?",
  "How do you run a script named test.sh after giving it execute permission?",
  "What will be the output of echo $((4 + 6))?",
  "Which operator is used inside [ ] to check if two numbers are equal?",
  "What will be the output of the following loop?\n\nfor i in 1 2 3; do\n    echo $i\ndone",
  "What is the use of if, else and fi in a shell script?"
];

const CONFIG = {
  // Paste the Web App URL you get after deploying Code.gs
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzcJTGzITr0ENBhr6eQ1lG2lY_i2onWOWwMfwB4E7699IYe1hMiFwjT6ge5fQuqfPF1/exec",

  EXAM_TITLE: "Daffodil International University, Department of Software Engineering. Lab Final Exam for 44J: D2 : Operating Systen and System Programming Lab",
  DURATION_MIN: 60,   // exam time in minutes
  VIVA_COUNT: 5,      // random knowledge-test questions per student

  // Even column no -> pink (Set B), odd column no -> green (Set A)
  SETS: {
    green: {
      label: "Set A",
      tree: T("Home (~)",
        T("Documents", T("ops"), T("logs", T("src"), T("bin"), T("archive")), T("dev")),
        T("Downloads", T("work")),
        T("Desktop")),
      // Each Linux question starts in its own practice terminal.
      //   cwd   = folder the terminal opens in
      //   empty = true -> only Documents, Downloads, Desktop exist (student builds the tree)
      //   dirs / files = extra folders / files that already exist (paths are relative to ~)
      //   explain = true -> also show a box for a written explanation
      linux: [
        { cwd: "~", empty: true,
          q: "Starting from your home folder (~), create the directory structure shown in the tree above (Documents, Downloads, and Desktop already exist, so create only the subdirectories inside them). Also, create an empty directory named temp inside bin, a file named config.cfg inside src, and a file named error.log inside archive." },
        { cwd: "~/Downloads/work",
          files: { "Downloads/report.pdf": "report\n", "Downloads/.settings": "x\n", "Downloads/notes.txt": "notes\n", "Downloads/data.csv": "a,b\n1,2\n" },
          q: "Suppose your terminal is currently opened inside the work folder. Display all files and directories inside the Downloads folder, including hidden files, sorted by modification time in long format." },
        { cwd: "~/Documents/logs/src",
          files: { "Documents/logs/archive/error.log": "ERROR: disk full\n" },
          q: "Suppose your terminal is opened in the src folder. A file named error.log exists inside the archive folder. Copy error.log into the ops folder using relative paths. Then move that copied file from ops into the bin folder and rename it to backup.log." },
        { cwd: "~/Documents/ops",
          q: "Suppose your terminal is opened in the ops folder. Create a file named run.sh inside the bin folder, open it using nano to write echo \"System Ready\", save and exit, and then grant read, write, and execute permissions to the owner, and read-only permission to the group and others using numeric mode." },
        { cwd: "~/Documents/logs/archive",
          q: "Suppose your terminal is opened in the archive folder. Using a single command, create three folders named v1, v2, and v3 inside the dev folder. Then navigate directly to the v2 folder and print your current working directory." },
        { cwd: "~/Documents/logs",
          q: "Suppose your terminal is opened in the logs folder. Write the text \"Server maintenance at midnight\" into a new file named notice.txt inside the work folder using echo, and then append \"Do not reboot\" to the same file without overwriting the first line." },
        { cwd: "~/Desktop", dirs: ["Documents/logs/bin/temp"], files: { "Documents/logs/archive/error.log": "ERROR: disk full\n" }, explain: true,
          q: "Suppose your terminal is opened in the Desktop folder. An empty folder named temp exists inside bin, and a non-empty folder named archive (containing error.log) exists inside logs. Delete both temp and archive using appropriate commands and explain why rmdir cannot be used for both." },
        { cwd: "~/Documents/logs/bin",
          q: "Suppose your terminal is opened in the bin folder. Create two empty files named app.py and test.py inside src using a single touch command. Then check the file permissions of all files inside src." },
        { cwd: "~/Documents/dev", gone: ["Documents/ops"], files: { "Documents/logs/src/config.cfg": "debug=true\n" },
          q: "Suppose your terminal is opened in the dev folder. Rename the ops folder (located under Documents) to operations, and simultaneously move config.cfg from src into this newly renamed operations folder." },
        { cwd: "~/Documents/logs/archive", files: { "Documents/readme.txt": "Documents folder\n" },
          q: "Suppose your terminal is opened in the archive folder. Navigate back to your Home (~) directory using the shortest possible cd command, and then list only the directories inside Documents with human-readable file sizes." }
      ],
      shell: [
        { n: 11, q: "Write a shell script that takes the base and height of a triangle as input from the user, calculates the area of the triangle, and displays the result." },
        { n: 12, q: "Write a shell script that takes a number as input from the user and checks whether the number is positive, negative, or zero, then displays an appropriate message." }
      ]
    },

    pink: {
      label: "Set B",
      tree: T("Home (~)",
        T("Documents", T("courses", T("cse"), T("eee"))),
        T("Downloads", T("media", T("audio")), T("iso")),
        T("Desktop", T("backup"))),
      linux: [
        { cwd: "~/Downloads/media/audio",
          q: "Suppose your terminal is opened in the audio folder. Using a single command, create three folders named lab1, lab2, and lab3 inside the cse folder. Then navigate to the lab3 folder and confirm your current location." },
        { cwd: "~/Downloads/iso",
          q: "Suppose your terminal is opened in the iso folder. Create a file named deploy.sh inside the backup folder, open it with nano to add the line echo \"Deployment Started\", save it, and then set permissions so that the owner has full access (rwx), the group has read and execute (r-x), and others have no permissions (---)." },
        { cwd: "~", empty: true,
          q: "Starting from your home folder (~), create the folder tree shown above (Documents, Downloads, and Desktop already exist). Additionally, create an empty folder named old inside eee, a file named syllabus.pdf inside cse, and a file named track1.mp3 inside audio." },
        { cwd: "~/Documents/courses/cse", dirs: ["Documents/courses/eee/old"], files: { "Downloads/media/audio/track1.mp3": "audio data\n" }, explain: true,
          q: "Suppose your terminal is opened in the cse folder. An empty directory named old exists in eee, and a file named track1.mp3 exists in audio. Remove both using relative paths and state the difference between the two removal commands used." },
        { cwd: "~/Desktop/backup",
          files: { "Documents/courses/.config": "x\n", "Documents/courses/cse/syllabus.pdf": "syllabus\n", "Documents/courses/eee/.hidden_notes": "x\n", "Documents/courses/eee/lab1.txt": "lab\n" },
          q: "Suppose your terminal is opened in the backup folder. Display all contents of the Documents directory recursively, showing hidden files and inode numbers in long listing format." },
        { cwd: "~/Documents/courses/eee",
          q: "Suppose your terminal is opened in the eee folder. Create a file named notes.txt inside the media folder and write \"Operating Systems Lab\" into it using echo. Then overwrite its content with \"Linux File System\" using echo and verify the final content." },
        { cwd: "~/Downloads/media", files: { "Documents/courses/cse/syllabus.pdf": "Course syllabus\n" },
          q: "Suppose your terminal is opened in the media folder. A file named syllabus.pdf exists in the cse folder. Copy syllabus.pdf into the iso folder. Then move the copied file from iso to the backup folder and rename it course_outline.pdf." },
        { cwd: "~/Documents/courses",
          q: "Suppose your terminal is opened in the courses folder. Jump directly to the audio folder using a single relative path, and once inside, create three empty files named a1.wav, a2.wav, and a3.wav at once." },
        { cwd: "~/Desktop", gone: ["Downloads/iso"], files: { "Downloads/media/audio/track1.mp3": "audio data\n" },
          q: "Suppose your terminal is opened in the Desktop folder. Rename the iso folder (inside Downloads) to images, and move track1.mp3 from audio into images." },
        { cwd: "~/Documents/courses/cse", files: { "Documents/courses/cse/syllabus.pdf": "Syllabus\n" },
          q: "Suppose your terminal is opened in the cse folder. Remove write permission for the group and others from syllabus.pdf using symbolic mode (for example, g-w,o-w), and verify the updated permissions using ls." }
      ],
      shell: [
        { n: 11, q: "Write a shell script that takes the marks of three subjects from the user, calculates the total marks and average, and displays both values." },
        { n: 12, q: "Write a shell script that takes a year as input from the user and determines whether it is a leap year or not." }
      ]
    },

    // ---------- Set C (easier) ----------
    blue: {
      label: "Set C",
      tree: T("Home (~)",
        T("Documents", T("school", T("math"), T("science"))),
        T("Downloads", T("photos")),
        T("Desktop", T("temp"))),
      linux: [
        { cwd: "~", empty: true,
          q: "Starting from your home folder (~), create the directory structure shown in the tree above (Documents, Downloads, and Desktop already exist, so create only the folders inside them). Also, create an empty file named notes.txt inside the math folder." },
        { cwd: "~/Documents/school", files: { "Documents/school/math/notes.txt": "math notes\n" },
          q: "Suppose your terminal is opened in the school folder. Display your current location, then move into the math folder using cd and list its contents in long format." },
        { cwd: "~/Desktop",
          q: "Suppose your terminal is opened in the Desktop folder. Create an empty file named hello.txt inside the temp folder using touch." },
        { cwd: "~/Documents/school",
          q: "Suppose your terminal is opened in the school folder. Write the text \"Welcome to Linux\" into a new file named welcome.txt inside the science folder using echo, and then display the content of the file using cat." },
        { cwd: "~/Downloads", files: { "Downloads/photos/pic1.jpg": "photo\n" },
          q: "Suppose your terminal is opened in the Downloads folder. A file named pic1.jpg exists inside the photos folder. Copy pic1.jpg into the temp folder (inside Desktop)." },
        { cwd: "~/Desktop/temp", files: { "Desktop/temp/hello.txt": "hello\n" },
          q: "Suppose your terminal is opened in the temp folder. A file named hello.txt exists here. Rename hello.txt to greeting.txt using mv, and then list the files to confirm." },
        { cwd: "~/Documents/school/math", files: { "Documents/school/math/notes.txt": "math notes\n" },
          q: "Suppose your terminal is opened in the math folder. Open notes.txt using nano, write Math is fun, save and exit, and then display the file content using cat." },
        { cwd: "~/Desktop", dirs: ["Desktop/oldfolder"], files: { "Documents/school/science/old.txt": "old\n" }, explain: true,
          q: "Suppose your terminal is opened in the Desktop folder. An empty folder named oldfolder exists inside Desktop, and a file named old.txt exists inside the science folder. Delete oldfolder using rmdir and delete old.txt using rm. Then explain in one or two sentences what rm and rmdir are used for." },
        { cwd: "~/Documents/school/math", files: { "Documents/school/math/notes.txt": "math notes\n" },
          q: "Suppose your terminal is opened in the math folder. Change the permission of notes.txt to 755 (owner: read, write, execute; group and others: read and execute) using numeric mode, and then check it using ls -l." },
        { cwd: "~/Documents/school/science",
          q: "Suppose your terminal is opened in the science folder. Go back to your Home (~) directory using cd, print your current directory, and then list the contents of the Documents folder." }
      ],
      shell: [
        { n: 11, q: "Write a shell script that takes two numbers as input from the user, adds them, and displays the sum." },
        { n: 12, q: "Write a shell script that takes a number as input from the user and checks whether it is even or odd, then displays an appropriate message." }
      ],
      viva: EASY_VIVA
    },

    // ---------- Set D (easier) ----------
    yellow: {
      label: "Set D",
      tree: T("Home (~)",
        T("Documents", T("office", T("reports"), T("letters"))),
        T("Downloads", T("music")),
        T("Desktop", T("backup"))),
      linux: [
        { cwd: "~", empty: true,
          q: "Starting from your home folder (~), create the directory structure shown in the tree above (Documents, Downloads, and Desktop already exist, so create only the folders inside them). Also, create an empty file named draft.txt inside the letters folder." },
        { cwd: "~/Documents/office",
          q: "Suppose your terminal is opened in the office folder. Print your current location, move into the reports folder using cd, then go back one level using cd .. and print your current location again." },
        { cwd: "~/Desktop",
          q: "Suppose your terminal is opened in the Desktop folder. Using a single mkdir command, create three folders named day1, day2, and day3 inside the backup folder." },
        { cwd: "~/Documents/office/reports",
          q: "Suppose your terminal is opened in the reports folder. Write the text \"Dear Sir\" into a new file named letter1.txt inside the letters folder using echo, then add the line \"Thank you\" to the same file without erasing the first line, and display the file using cat." },
        { cwd: "~/Downloads", files: { "Downloads/music/song1.mp3": "song\n" },
          q: "Suppose your terminal is opened in the Downloads folder. A file named song1.mp3 exists inside the music folder. Move song1.mp3 into the backup folder (inside Desktop)." },
        { cwd: "~/Desktop/backup", files: { "Desktop/backup/old_notes.txt": "notes\n" },
          q: "Suppose your terminal is opened in the backup folder. A file named old_notes.txt exists here. Make a copy of it named new_notes.txt in the same folder, and then list the files to confirm." },
        { cwd: "~/Documents/office/letters", files: { "Documents/office/letters/draft.txt": "" },
          q: "Suppose your terminal is opened in the letters folder. Open draft.txt using nano, write Hello World, save and exit, and then display the file content using cat." },
        { cwd: "~/Documents/office", files: { "Documents/office/reports/sales.txt": "Jan 100\nFeb 200\nMar 300\n" },
          q: "Suppose your terminal is opened in the office folder. A file named sales.txt exists inside the reports folder. Display its content using cat, and then count its number of lines using wc -l." },
        { cwd: "~/Documents/office/reports", files: { "Documents/office/reports/script.sh": "echo hi\n" },
          q: "Suppose your terminal is opened in the reports folder. A file named script.sh exists here. Give execute permission to the owner using symbolic mode (u+x), and then check the permissions using ls -l." },
        { cwd: "~/Documents/office/letters", dirs: ["Documents/office/oldfolder"], files: { "Documents/office/letters/old_letter.txt": "old\n" }, explain: true,
          q: "Suppose your terminal is opened in the letters folder. A file named old_letter.txt exists here, and an empty folder named oldfolder exists inside the office folder. Delete old_letter.txt using rm and delete oldfolder using rmdir (use ../ to reach it). Then explain which command is used for files and which is used for empty folders." }
      ],
      shell: [
        { n: 11, q: "Write a shell script that takes the length and width of a rectangle as input from the user, calculates the area, and displays the result." },
        { n: 12, q: "Write a shell script that takes a person's age as input from the user and displays whether the person is eligible to vote (age 18 or above) or not." }
      ],
      viva: EASY_VIVA
    }
  },

  // Knowledge test pool: each student gets VIVA_COUNT random questions, one at a time, like a chat.
  VIVA_POOL: [
    "A student claims that pwd and echo $PWD always produce the exact same output, even when inside a symbolic link directory. Do you agree? Why or why not?",
    "Suppose you are currently in /home/user/docs/reports and run cd ../../.. What will be the output if you immediately run pwd?",
    "A classmate says, \"Running cd with no arguments takes you to the root directory (/).\" Is this statement correct? Explain.",
    "You run cd - twice in a row. Where will you end up, and what will be printed on the terminal?",
    "What will be the output of ls -a inside a newly created empty directory?",
    "Someone claims that ls -l shows the exact disk space occupied by a directory and all its subdirectories inside the size column. Is this correct?",
    "Suppose a directory contains file1.txt, .hidden.txt, and script.sh. What will be the difference in output between ls -A and ls -a?",
    "If you run ls -d * inside a folder that contains both files and subdirectories, what will be the output?",
    "A student runs mkdir a/b/c in an empty folder and gets a \"No such file or directory\" error. Is it correct to fix this using mkdir -r a/b/c? If not, what is the right flag?",
    "Suppose report.txt already exists with 50 lines of text. A student runs touch report.txt and panics, thinking all 50 lines have been erased. Do you agree with their concern? What actually happened?",
    "What will be the output if you run touch file{1..3}.txt followed by ls?",
    "While editing a file in nano, a student presses Ctrl + Z thinking it will undo their last typed word. Is this correct? What actually happens in Linux when you press Ctrl + Z?",
    "In nano, if you press Ctrl + K three times on three consecutive lines and then press Ctrl + U once, what will happen to the text?",
    "Suppose dir1 contains a.txt and b.txt, while dir2 does not exist yet. What will be the result of running cp -r dir1 dir2?",
    "A student says, \"When you copy a file using cp file1.txt file2.txt, both files share the exact same inode number.\" Is this statement correct?",
    "Suppose data.txt is inside folderA, and folderB does not exist. What happens if you run mv folderA/data.txt folderB? Will it throw an error or rename the file?",
    "A student runs mv file1.txt file2.txt when file2.txt already exists. Does Linux ask for confirmation by default, or does it silently overwrite file2.txt?",
    "You have a directory named project that contains a single hidden file .gitkeep. If you run rmdir project, will it succeed? Why or why not?",
    "What will happen if you run rmdir -p a/b/c when c is empty, b contains only c, and a contains b along with a file named note.txt?",
    "A student claims that rm -r foldername and rmdir foldername behave identically if foldername is empty. Do you agree?",
    "Why is rm * inside a directory unable to delete a file named .env, and how would you remove it?",
    "What permissions are represented by chmod 644 index.html, and why is this the standard permission for web files?",
    "Suppose a directory secret has permissions drw-r--r-- (644). If a regular user tries to run cd secret or ls secret/file.txt, what will be the output?",
    "A student runs chmod 777 script.sh and then runs chmod g-w,o=r script.sh. What will be the final symbolic permission string shown in ls -l?",
    "Is it correct to say that chmod +x file.sh and chmod u+x file.sh always do the exact same thing? Explain.",
    "What will be the output of echo 'Your current directory is $PWD' versus echo \"Your current directory is $PWD\"?",
    "Suppose msg.txt contains the word Hello. What will be inside msg.txt after running echo -n \"World\" > msg.txt?",
    "What will be the output of echo -e \"Line1\\tLine2\\nLine3\"?",
    "A student runs echo \"First\" > log.txt followed by echo \"Second\" > log.txt. What will cat log.txt display, and how should the second command be modified to keep both lines?",
    "If a shell script does not start with #!/bin/bash, is it impossible to run it? Explain what happens when you execute it with ./script.sh versus bash script.sh.",
    "A student writes name = \"Rahim\" (with spaces around =) in a shell script. Is this syntax correct in Bash? What error or behavior will occur?",
    "What will be the output of the following shell snippet?\n\na=10\nb=20\necho $a+$b",
    "What will be the output of the following code?\n\nx=5\ny=2\necho $((x / y))",
    "A student uses if [ $a > $b ] to compare two numbers 10 and 2 in a shell script and gets the wrong result (and an unexpected file named 2 created in the folder). Is their syntax correct? Why did this happen?",
    "What will be the output of this script if the user enters 0?\n\nread num\nif [ $num -gt 0 ]; then\n    echo \"Positive\"\nelif [ $num -lt 0 ]; then\n    echo \"Negative\"\nelse\n    echo \"Zero\"\nfi",
    "In Bash, if you write if [$a -eq 5] without spaces inside the brackets, is it valid syntax? Why does Bash complain?",
    "What will be the output of the following loop?\n\nfor i in 1 2 3 4 5; do\n    if [ $i -eq 3 ]; then\n        continue\n    fi\n    echo -n \"$i \"\ndone",
    "A student claims that [ \"05\" = \"5\" ] and [ \"05\" -eq \"5\" ] both evaluate to true in Bash. Do you agree?",
    "What will be the output of running ./myscript.sh alpha beta gamma if myscript.sh contains echo \"$# : $2\"?",
    "Suppose a command inside a shell script fails with a syntax error. What will be the value of $? immediately after that command runs?",
    "What will be the output of the following while loop?\n\ncount=3\nwhile [ $count -gt 0 ]; do\n    echo $count\n    count=$((count - 1))\ndone",
    "A student writes read -p \"Enter age: \" $age in their script. Is this correct? What is wrong with $age here?",
    "What will be the output if you execute echo $((10 % 3)) in a shell script?",
    "Suppose a script checks if a file exists using if [ -f \"data.txt\" ]. What does -f specifically check, and how is it different from -d and -e?",
    "What will be the output of the following script?\n\nstr=\"Linux\"\nif [ -z \"$str\" ]; then\n    echo \"Empty\"\nelse\n    echo \"Not Empty\"\nfi",
    "A student creates a script with touch test.sh, writes code inside it using nano, and immediately tries to run ./test.sh, getting \"Permission denied\". Is the script corrupted, or what step did they miss?",
    "What will be the output of echo \"Result: $(expr 4 \\* 5)\"? Why is the backslash \\ required before * in expr?",
    "In a shell script, what is the difference between exit 0 and exit 1?",
    "What will be the output of the following script?\n\nfor file in *.txt; do\n    echo \"Processing $file\"\ndone\n\n(Assume there are NO .txt files in the current directory.)",
    "A classmate says, \"Once you make a shell script executable with chmod +x script.sh, you can run it from any directory simply by typing script.sh.\" Do you agree? Explain why or why not."
  ]
};

// ============================================================
//  APP LOGIC (no need to edit below this line)
// ============================================================
// ============================================================
//  VIRTUAL LINUX TERMINAL (practice terminal, runs in the browser)
// ============================================================
const HOME = "/home/student";
const T0 = Date.UTC(2026, 11, 7, 10, 0, 0);
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SPECIALS = "*?[]{},~$";
const ph = (c) => String.fromCharCode(0xE000 + SPECIALS.indexOf(c));
const unph = (s) => s.replace(/[-]/g, (c) => SPECIALS[c.charCodeAt(0) - 0xE000]);
const hide = (s) => s.replace(/[*?\[\]{},~$]/g, ph);
const escHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

class VFS {
  constructor() { this.ino = 1000; this.clock = T0 - 3 * 86400000; this.root = this.dir(); }
  tick() { this.clock += 60000; return this.clock; }
  dir() { return { type: "dir", mode: 0o755, kids: new Map(), ino: this.ino++, mtime: this.tick() }; }
  file(content = "", mode = 0o644) { return { type: "file", mode, content, ino: this.ino++, mtime: this.tick() }; }
  get(abs) {
    let n = this.root;
    for (const p of abs.split("/")) { if (!p) continue; if (!n || n.type !== "dir") return null; n = n.kids.get(p); }
    return n || null;
  }
}
const dirname = (abs) => { const i = abs.lastIndexOf("/"); return i <= 0 ? "/" : abs.slice(0, i); };
const basename = (abs) => abs.slice(abs.lastIndexOf("/") + 1);
const joinp = (a, b) => (a === "/" ? "/" + b : a + "/" + b);
function normPath(p, cwd) {
  if (p === "~" || p.startsWith("~/")) p = HOME + p.slice(1);
  const out = [];
  for (const s of (p.startsWith("/") ? p : cwd + "/" + p).split("/")) {
    if (!s || s === ".") continue;
    if (s === "..") out.pop(); else out.push(s);
  }
  return "/" + out.join("/");
}
const can = (n, m) => !!(n.mode & { r: 0o400, w: 0o200, x: 0o100 }[m]);

function braceExpand(s) {
  const i = s.indexOf("{");
  if (i < 0) return [s];
  let depth = 0, j = i;
  for (; j < s.length; j++) {
    if (s[j] === "{") depth++;
    else if (s[j] === "}") { depth--; if (depth === 0) break; }
  }
  if (j >= s.length) return [s];
  const pre = s.slice(0, i), body = s.slice(i + 1, j), post = s.slice(j + 1);
  const parts = []; let d = 0, cur = "";
  for (const ch of body) {
    if (ch === "{") d++;
    if (ch === "}") d--;
    if (ch === "," && d === 0) { parts.push(cur); cur = ""; } else cur += ch;
  }
  parts.push(cur);
  let alts;
  if (parts.length > 1) alts = parts.flatMap(braceExpand);
  else {
    const m = body.match(/^(-?\d+)\.\.(-?\d+)$/), m2 = body.match(/^([a-zA-Z])\.\.([a-zA-Z])$/);
    if (m) {
      const a = +m[1], b = +m[2]; alts = [];
      if (a <= b) for (let k = a; k <= b; k++) alts.push(String(k)); else for (let k = a; k >= b; k--) alts.push(String(k));
    } else if (m2) {
      const a = m2[1].charCodeAt(0), b = m2[2].charCodeAt(0); alts = [];
      if (a <= b) for (let k = a; k <= b; k++) alts.push(String.fromCharCode(k)); else for (let k = a; k >= b; k--) alts.push(String.fromCharCode(k));
    } else return braceExpand(post).map((p) => pre + "{" + body + "}" + p);
  }
  const posts = braceExpand(post), out = [];
  for (const a of alts) for (const p of posts) out.push(pre + a + p);
  return out;
}

function globToRegex(seg) {
  let r = "^";
  for (let i = 0; i < seg.length; i++) {
    const c = seg[i];
    if (c === "*") r += "[^/]*";
    else if (c === "?") r += ".";
    else if (c === "[") {
      const j = seg.indexOf("]", i + 2);
      if (j < 0) r += "\\[";
      else { r += "[" + seg.slice(i + 1, j).replace(/^!/, "^").replace(/\\/g, "\\\\") + "]"; i = j; }
    } else r += unph(c).replace(/[.+^${}()|\\]/g, "\\$&");
  }
  return new RegExp(r + "$");
}

// ---------- line lexer ----------
function lexLine(line) {
  const toks = []; let i = 0, cur = null; const n = line.length;
  const flush = () => { if (cur) { toks.push({ t: "w", parts: cur }); cur = null; } };
  const add = (s, q) => {
    if (!cur) cur = [];
    const last = cur[cur.length - 1];
    if (last && last.q === q) last.s += s; else cur.push({ s, q });
  };
  while (i < n) {
    const c = line[i];
    if (c === " " || c === "\t") { flush(); i++; continue; }
    if (c === "'") {
      const j = line.indexOf("'", i + 1);
      if (j < 0) throw new Error("unexpected EOF while looking for matching `''");
      add(line.slice(i + 1, j), "s"); i = j + 1; continue;
    }
    if (c === '"') {
      let j = i + 1, s = "";
      while (j < n && line[j] !== '"') {
        if (line[j] === "\\" && j + 1 < n && '"\\$`'.includes(line[j + 1])) { s += line[j + 1] === "$" ? ph("$") : line[j + 1]; j += 2; }
        else s += line[j++];
      }
      if (j >= n) throw new Error("unexpected EOF while looking for matching `\"'");
      add(s, "d"); i = j + 1; continue;
    }
    if (c === "\\") { if (i + 1 < n) add(line[i + 1], "s"); i += 2; continue; }
    const two = line.slice(i, i + 2);
    if (two === "&&" || two === "||" || two === ">>") { flush(); toks.push({ t: "o", v: two }); i += 2; continue; }
    if (c === "2" && !cur && line[i + 1] === ">") { toks.push({ t: "o", v: "2>" }); i += 2; continue; }
    if (c === "|" || c === ";" || c === ">" || c === "<" || c === "&") { flush(); toks.push({ t: "o", v: c }); i++; continue; }
    add(c, "n"); i++;
  }
  flush();
  return toks;
}

const LONGOPT = { "--all": "a", "--recursive": "r", "--force": "f", "--parents": "p", "--verbose": "v", "--human-readable": "h" };
function parseFlags(args, spec, name, c) {
  const f = new Set(), rest = []; let end = false;
  for (const a of args) {
    if (end || a === "-" || a[0] !== "-") { rest.push(a); continue; }
    if (a === "--") { end = true; continue; }
    if (a.startsWith("--")) {
      const m = LONGOPT[a];
      if (m && spec.includes(m)) f.add(m);
      else { c.e(`${name}: unrecognized option '${a}'\nTry '${name} --help' for more information.\n`); return null; }
      continue;
    }
    for (const ch of a.slice(1)) {
      if (!spec.includes(ch)) { c.e(`${name}: invalid option -- '${ch}'\nTry '${name} --help' for more information.\n`); return null; }
      f.add(ch);
    }
  }
  if (f.has("R") && name !== "ls") f.add("r");
  return { f, rest };
}

const sortKey = (name) => name.replace(/^\./, "").toLowerCase();
const cmpName = (a, b) => { const x = sortKey(a), y = sortKey(b); return x < y ? -1 : x > y ? 1 : a < b ? -1 : a > b ? 1 : 0; };
function modeStr(n) {
  let s = n.type === "dir" ? "d" : "-";
  for (const [b, ch] of [[0o400, "r"], [0o200, "w"], [0o100, "x"], [0o40, "r"], [0o20, "w"], [0o10, "x"], [0o4, "r"], [0o2, "w"], [0o1, "x"]]) s += n.mode & b ? ch : "-";
  return s;
}
function humanSize(sz) {
  if (sz < 1024) return String(sz);
  let v = sz / 1024; const u = ["K", "M", "G", "T"]; let k = 0;
  while (v >= 1024 && k < 3) { v /= 1024; k++; }
  return (v < 10 ? (Math.ceil(v * 10) / 10).toFixed(1) : String(Math.ceil(v))) + u[k];
}
function fmtDate(ms) {
  const d = new Date(ms);
  return MON[d.getUTCMonth()] + " " + String(d.getUTCDate()).padStart(2, " ") + " " + String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0");
}
const sizeOf = (n) => (n.type === "dir" ? 4096 : n.content.length);
const blocksOf = (n) => (n.type === "dir" ? 4 : n.content.length === 0 ? 0 : Math.ceil(n.content.length / 4096) * 4);
const nlinkOf = (n) => (n.type === "dir" ? 2 + [...n.kids.values()].filter((k) => k.type === "dir").length : 1);

function applyMode(cur, str, isDir) {
  if (/^[0-7]{1,4}$/.test(str)) return parseInt(str, 8) & 0o777;
  let m = cur;
  for (const clause of str.split(",")) {
    const r = clause.match(/^([ugoa]*)([-+=])([rwxXst]*)$/);
    if (!r) return null;
    const who = r[1] || "a";
    let bits = 0;
    for (const p of r[3]) {
      const perm = p === "r" ? 4 : p === "w" ? 2 : p === "x" ? 1 : p === "X" ? (isDir || (cur & 0o111) ? 1 : 0) : 0;
      bits |= perm;
    }
    let mask = 0, set = 0;
    for (const w of who === "a" ? "ugo" : who) {
      const shift = w === "u" ? 6 : w === "g" ? 3 : 0;
      mask |= 7 << shift; set |= bits << shift;
    }
    if (r[2] === "+") m |= set; else if (r[2] === "-") m &= ~set; else m = (m & ~mask) | set;
  }
  return m & 0o777;
}

// ============================================================
class Term {
  constructor(spec) {
    this.fs = new VFS(); this.cwd = HOME; this.oldpwd = null; this.hist = []; this.status = 0;
    this.hooks = { nano: null };
    this.build(spec);
  }
  mkdirp(abs) {
    let n = this.fs.root, path = "";
    for (const p of abs.split("/").filter(Boolean)) {
      path += "/" + p;
      let k = n.kids.get(p);
      if (!k) { k = this.fs.dir(); n.kids.set(p, k); }
      n = k;
    }
    return n;
  }
  build(spec) {
    this.mkdirp(HOME);
    for (const d of spec.dirs || []) this.mkdirp(joinp(HOME, d));
    for (const [p, content] of Object.entries(spec.files || {})) {
      const abs = joinp(HOME, p), dn = this.mkdirp(dirname(abs));
      dn.kids.set(basename(abs), this.fs.file(content));
    }
    this.fs.clock = T0;
    if (spec.cwd) this.cwd = normPath(spec.cwd, HOME);
  }
  // Continue in the same file system for the next question: create only what is missing, never overwrite.
  seed(spec) {
    const keep = this.fs.clock;
    this.fs.clock = T0 - 86400000;
    for (const d of spec.dirs || []) this.mkdirp(joinp(HOME, d));
    for (const [p, content] of Object.entries(spec.files || {})) {
      const abs = joinp(HOME, p);
      if (this.fs.get(abs)) continue;
      this.mkdirp(dirname(abs)).kids.set(basename(abs), this.fs.file(content));
    }
    this.fs.clock = Math.max(keep, this.fs.clock);
    if (spec.cwd) this.cwd = normPath(spec.cwd, HOME);
    this.oldpwd = null; this.hist = []; this.status = 0;
  }
  shown() { return this.cwd === HOME ? "~" : this.cwd.startsWith(HOME + "/") ? "~" + this.cwd.slice(HOME.length) : this.cwd; }
  prompt() { return "student@linux:" + this.shown() + "$ "; }
  getVar(name) {
    return { HOME, PWD: this.cwd, OLDPWD: this.oldpwd || "", USER: "student", "?": String(this.status), SHELL: "/bin/bash" }[name] ?? "";
  }
  expandVars(s) { return s.replace(/\$(\?|\w+|\{\w+\})/g, (m, name) => this.getVar(name.replace(/[{}]/g, ""))); }

  glob(pat) {
    const abs = pat.startsWith("/"), trailing = pat.length > 1 && pat.endsWith("/");
    const segs = pat.split("/").filter((s) => s !== "");
    let cur = [{ disp: abs ? "/" : "", abs: abs ? "/" : this.cwd }];
    segs.forEach((seg, idx) => {
      const last = idx === segs.length - 1, next = [];
      for (const b of cur) {
        const bn = this.fs.get(b.abs);
        if (!bn || bn.type !== "dir") continue;
        if (!/[*?\[]/.test(seg)) {
          const s = unph(seg);
          let target = normPath(s, b.abs), tn = this.fs.get(target);
          if (tn && (last || tn.type === "dir")) next.push({ disp: b.disp + s + (last ? "" : "/"), abs: target, n: tn });
        } else {
          const re = globToRegex(seg), dot = seg.startsWith(".");
          for (const [k, v] of [...bn.kids.entries()].sort((a, b2) => cmpName(a[0], b2[0]))) {
            if (k[0] === "." && !dot) continue;
            if (!re.test(k)) continue;
            if (!last && v.type !== "dir") continue;
            next.push({ disp: b.disp + k + (last ? "" : "/"), abs: joinp(b.abs, k), n: v });
          }
        }
      }
      cur = next;
    });
    let res = cur;
    if (trailing) res = res.filter((r) => r.n && r.n.type === "dir").map((r) => ({ ...r, disp: r.disp + "/" }));
    return res.map((r) => r.disp);
  }
  expandWord(parts) {
    let raw = "", hasQ = false;
    for (const p of parts) {
      if (p.q === "s") { raw += hide(p.s); hasQ = true; }
      else if (p.q === "d") { raw += hide(this.expandVars(p.s)); hasQ = true; }
      else raw += this.expandVars(p.s);
    }
    if (raw === "" && !hasQ) return [];
    const res = [];
    for (let w of braceExpand(raw)) {
      if (w === "~" || w.startsWith("~/")) w = HOME + w.slice(1);
      if (/[*?\[]/.test(w)) { const m = this.glob(w); if (m.length) { res.push(...m); continue; } }
      res.push(unph(w));
    }
    return res;
  }

  async exec(line) {
    const res = { out: [], clear: false };
    const trimmed = line.trim();
    if (!trimmed) return res;
    this.hist.push(trimmed);
    let toks;
    try { toks = lexLine(trimmed); }
    catch (e) { res.out.push({ s: "bash: " + e.message + "\n" }); this.status = 2; return res; }
    // split into pipelines
    const segs = []; let cur = [], op = ";";
    for (const t of toks) {
      if (t.t === "o" && (t.v === ";" || t.v === "&&" || t.v === "||")) { segs.push({ op, toks: cur }); cur = []; op = t.v; }
      else cur.push(t);
    }
    segs.push({ op, toks: cur });
    for (const sg of segs) {
      if (sg.op === "&&" && this.status !== 0) continue;
      if (sg.op === "||" && this.status === 0) continue;
      if (!sg.toks.length) { continue; }
      await this.runPipeline(sg.toks, res);
    }
    return res;
  }
  async runPipeline(toks, res) {
    const stages = []; let cur = [];
    for (const t of toks) { if (t.t === "o" && t.v === "|") { stages.push(cur); cur = []; } else cur.push(t); }
    stages.push(cur);
    let stdin = null;
    for (let i = 0; i < stages.length; i++) {
      const last = i === stages.length - 1;
      const r = await this.runCmd(stages[i], stdin, res, last);
      stdin = r.plain;
      if (last) this.status = r.status;
    }
  }
  async runCmd(toks, stdin, res, last) {
    const words = [], redirs = [];
    for (let i = 0; i < toks.length; i++) {
      const t = toks[i];
      if (t.t === "o") {
        if (t.v === "&") continue;
        const tg = toks[i + 1];
        if (!tg || tg.t !== "w") { res.out.push({ s: "bash: syntax error near unexpected token `" + (tg ? tg.v : "newline") + "'\n" }); return { status: 2, plain: "" }; }
        redirs.push({ op: t.v, target: this.expandWord(tg.parts)[0] ?? "" }); i++;
      } else words.push(...this.expandWord(t.parts));
    }
    if (!words.length) return { status: 0, plain: "" };
    const chunks = [];
    const c = {
      stdin,
      w: (s, h) => chunks.push({ s, h }),
      e: (s) => chunks.push({ s, err: true }),
      tty: false, clear: false
    };
    const outRedirect = redirs.filter((r) => r.op === ">" || r.op === ">>").pop();
    const errRedirect = redirs.find((r) => r.op === "2>");
    const inRedirect = redirs.find((r) => r.op === "<");
    c.tty = !outRedirect && last;
    if (inRedirect) {
      const n = this.fs.get(normPath(inRedirect.target, this.cwd));
      if (!n || n.type !== "file") { res.out.push({ s: `bash: ${inRedirect.target}: No such file or directory\n`, err: true }); return { status: 1, plain: "" }; }
      c.stdin = n.content;
    }
    const name = words[0], args = words.slice(1);
    let status;
    const fn = CMDS[name];
    if (fn) status = (await fn(this, args, c)) | 0;
    else if (name.includes("/") || name === "bash" || name === "sh") status = await this.runScript(name, args, c);
    else { c.e(`${name}: command not found\n`); status = 127; }
    let plain = "";
    for (const ch of chunks) if (!ch.err) plain += ch.s;
    if (c.clear) res.clear = true;
    for (const ch of chunks) {
      if (ch.err) { if (errRedirect) { if (errRedirect.target !== "/dev/null") this.writeRedirect(errRedirect.target, ch.s, true, res); } else res.out.push({ s: ch.s, err: true }); }
    }
    if (outRedirect && last) {
      if (!this.writeRedirect(outRedirect.target, plain, outRedirect.op === ">>", res)) status = 1;
      plain = "";
    } else if (last) {
      for (const ch of chunks) if (!ch.err) res.out.push(ch);
    }
    return { status, plain };
  }
  writeRedirect(target, text, append, res) {
    if (target === "/dev/null") return true;
    const abs = normPath(target, this.cwd), n = this.fs.get(abs), pn = this.fs.get(dirname(abs));
    if (!pn || pn.type !== "dir") { res.out.push({ s: `bash: ${target}: No such file or directory\n`, err: true }); return false; }
    if (n && n.type === "dir") { res.out.push({ s: `bash: ${target}: Is a directory\n`, err: true }); return false; }
    if (n && !can(n, "w")) { res.out.push({ s: `bash: ${target}: Permission denied\n`, err: true }); return false; }
    if (n) { n.content = append ? n.content + text : text; n.mtime = this.fs.tick(); }
    else { pn.kids.set(basename(abs), this.fs.file(text)); pn.mtime = this.fs.tick(); }
    return true;
  }
  async runScript(name, args, c) {
    let file = name, rest = args;
    if (name === "bash" || name === "sh") {
      file = args[0];
      if (!file) { c.e("bash: this practice terminal cannot start an interactive shell\n"); return 1; }
      rest = args.slice(1);
    }
    const abs = normPath(file, this.cwd), n = this.fs.get(abs);
    if (!n) { c.e(`bash: ${file}: No such file or directory\n`); return 127; }
    if (n.type === "dir") { c.e(`bash: ${file}: Is a directory\n`); return 126; }
    if (name !== "bash" && name !== "sh" && !can(n, "x")) { c.e(`bash: ${file}: Permission denied\n`); return 126; }
    if (typeof BashRunner === "undefined") { c.e("bash: scripts cannot run here\n"); return 1; }
    const t = this;
    const fsApi = {
      read: (p) => { const x = t.fs.get(normPath(p, t.cwd)); return x && x.type === "file" ? x.content : null; },
      write: (p, s, append) => { const r = { out: [] }; return t.writeRedirect(p, s, append, r); },
      exists: (p) => !!t.fs.get(normPath(p, t.cwd)),
      isDir: (p) => { const x = t.fs.get(normPath(p, t.cwd)); return !!x && x.type === "dir"; },
      isFile: (p) => { const x = t.fs.get(normPath(p, t.cwd)); return !!x && x.type === "file"; },
      list: (p) => { const x = t.fs.get(normPath(p || ".", t.cwd)); return x && x.type === "dir" ? [...x.kids.keys()].filter((k) => k[0] !== ".").sort(cmpName) : []; },
      cwd: () => t.cwd
    };
    const runner = new BashRunner({ write: (s) => c.w(s), readLine: async () => null, fs: fsApi, args: rest, name: file });
    return await runner.run(n.content);
  }
}

// ============================================================
//  COMMANDS
// ============================================================
const CMDS = {
  pwd(t, args, c) { c.w(t.cwd + "\n"); return 0; },

  cd(t, args, c) {
    if (args.length > 1) { c.e("bash: cd: too many arguments\n"); return 1; }
    let target = args[0], show = false;
    if (target === undefined) target = HOME;
    if (target === "-") { if (!t.oldpwd) { c.e("bash: cd: OLDPWD not set\n"); return 1; } target = t.oldpwd; show = true; }
    const abs = normPath(target, t.cwd), n = t.fs.get(abs);
    if (!n) { c.e(`bash: cd: ${args[0]}: No such file or directory\n`); return 1; }
    if (n.type !== "dir") { c.e(`bash: cd: ${args[0]}: Not a directory\n`); return 1; }
    if (!can(n, "x")) { c.e(`bash: cd: ${args[0]}: Permission denied\n`); return 1; }
    t.oldpwd = t.cwd; t.cwd = abs;
    if (show) c.w(abs + "\n");
    return 0;
  },

  ls(t, args, c) {
    const p = parseFlags(args, "alAhtrRid1", "ls", c); if (!p) return 2;
    const F = p.f, long = F.has("l"), human = F.has("h"), showInode = F.has("i");
    const targets = p.rest.length ? p.rest : ["."];
    let status = 0;
    const files = [], dirs = [];
    for (const a of targets) {
      const abs = normPath(a, t.cwd), n = t.fs.get(abs);
      if (!n) { c.e(`ls: cannot access '${a}': No such file or directory\n`); status = 2; continue; }
      if (n.type === "dir" && !F.has("d")) dirs.push({ name: a, abs, n }); else files.push({ name: a, abs, n });
    }
    const sorter = (es) => {
      es = es.slice();
      if (F.has("t")) es.sort((a, b) => b.n.mtime - a.n.mtime || cmpName(a.name, b.name));
      else es.sort((a, b) => cmpName(a.name, b.name));
      if (F.has("r")) es.reverse();
      return es;
    };
    const colorize = (e, txt) => {
      const x = escHtml(txt);
      return e.n.type === "dir" ? `<span class="c-dir">${x}</span>` : (e.n.mode & 0o100 ? `<span class="c-exe">${x}</span>` : x);
    };
    const render = (es, withTotal) => {
      if (long) {
        const nl = es.map((e) => String(nlinkOf(e.n))), sz = es.map((e) => (human ? humanSize(sizeOf(e.n)) : String(sizeOf(e.n))));
        const wn = Math.max(1, ...nl.map((s) => s.length)), ws = Math.max(1, ...sz.map((s) => s.length));
        const wi = showInode ? Math.max(...es.map((e) => String(e.n.ino).length)) : 0;
        if (withTotal) {
          const tot = es.reduce((a, e) => a + blocksOf(e.n), 0);
          c.w("total " + (human ? humanSize(tot * 1024) : tot) + "\n");
        }
        es.forEach((e, i) => {
          const pre = showInode ? String(e.n.ino).padStart(wi) + " " : "";
          const head = `${pre}${modeStr(e.n)} ${nl[i].padStart(wn)} student student ${sz[i].padStart(ws)} ${fmtDate(e.n.mtime)} `;
          c.w(head + e.name + "\n", escHtml(head) + colorize(e, e.name) + "\n");
        });
      } else if (es.length) {
        const label = (e) => (showInode ? e.n.ino + " " : "") + e.name;
        if (c.tty && !F.has("1")) c.w(es.map(label).join("  ") + "\n", es.map((e) => (showInode ? e.n.ino + " " : "") + colorize(e, e.name)).join("  ") + "\n");
        else c.w(es.map(label).join("\n") + "\n", es.map((e) => (showInode ? e.n.ino + " " : "") + colorize(e, e.name)).join("\n") + "\n");
      }
    };
    const listDir = (abs, dn) => {
      const es = [];
      if (F.has("a")) es.push({ name: ".", n: dn, abs }, { name: "..", n: t.fs.get(dirname(abs)), abs: dirname(abs) });
      for (const [k, v] of dn.kids) { if (k[0] === "." && !F.has("a") && !F.has("A")) continue; es.push({ name: k, n: v, abs: joinp(abs, k) }); }
      return sorter(es);
    };
    let first = true;
    const header = (disp) => { if (!first) c.w("\n"); c.w(disp + ":\n"); first = false; };
    const multi = targets.length > 1 || F.has("R");
    if (files.length) { render(sorter(files), false); first = false; }
    const walk = (d) => {
      if (multi) header(d.name); else first = false;
      if (!can(d.n, "r")) { c.e(`ls: cannot open directory '${d.name}': Permission denied\n`); status = 2; return; }
      const es = listDir(d.abs, d.n);
      render(es, true);
      if (F.has("R")) for (const e of es) if (e.n.type === "dir" && e.name !== "." && e.name !== "..") walk({ name: d.name.replace(/\/$/, "") + "/" + e.name, abs: e.abs, n: e.n });
    };
    for (const d of sorter(dirs)) walk(d);
    return status;
  },

  mkdir(t, args, c) {
    const p = parseFlags(args, "pv", "mkdir", c); if (!p) return 1;
    if (!p.rest.length) { c.e("mkdir: missing operand\nTry 'mkdir --help' for more information.\n"); return 1; }
    let st = 0;
    for (const a of p.rest) {
      const abs = normPath(a, t.cwd), n = t.fs.get(abs);
      if (n) { if (!p.f.has("p")) { c.e(`mkdir: cannot create directory ‘${a}’: File exists\n`); st = 1; } else if (n.type !== "dir") { c.e(`mkdir: cannot create directory ‘${a}’: File exists\n`); st = 1; } continue; }
      const pn = t.fs.get(dirname(abs));
      if (p.f.has("p")) {
        let chk = "", bad = false;
        for (const part of abs.split("/").filter(Boolean)) { chk += "/" + part; const x = t.fs.get(chk); if (x && x.type !== "dir") bad = true; }
        if (bad) { c.e(`mkdir: cannot create directory ‘${a}’: Not a directory\n`); st = 1; continue; }
        t.mkdirp(abs); if (p.f.has("v")) c.w(`mkdir: created directory '${a}'\n`);
      } else if (!pn || pn.type !== "dir") { c.e(`mkdir: cannot create directory ‘${a}’: No such file or directory\n`); st = 1; }
      else if (!can(pn, "w")) { c.e(`mkdir: cannot create directory ‘${a}’: Permission denied\n`); st = 1; }
      else { pn.kids.set(basename(abs), t.fs.dir()); pn.mtime = t.fs.tick(); if (p.f.has("v")) c.w(`mkdir: created directory '${a}'\n`); }
    }
    return st;
  },

  touch(t, args, c) {
    const p = parseFlags(args, "cam", "touch", c); if (!p) return 1;
    if (!p.rest.length) { c.e("touch: missing file operand\nTry 'touch --help' for more information.\n"); return 1; }
    let st = 0;
    for (const a of p.rest) {
      const abs = normPath(a, t.cwd), n = t.fs.get(abs);
      if (n) { n.mtime = t.fs.tick(); continue; }
      if (p.f.has("c")) continue;
      const pn = t.fs.get(dirname(abs));
      if (!pn || pn.type !== "dir") { c.e(`touch: cannot touch '${a}': No such file or directory\n`); st = 1; continue; }
      if (!can(pn, "w")) { c.e(`touch: cannot touch '${a}': Permission denied\n`); st = 1; continue; }
      pn.kids.set(basename(abs), t.fs.file("")); pn.mtime = t.fs.tick();
    }
    return st;
  },

  cp(t, args, c) {
    const p = parseFlags(args, "rRaivfnu", "cp", c); if (!p) return 1;
    const rec = p.f.has("r") || p.f.has("a");
    if (p.rest.length < 1) { c.e("cp: missing file operand\nTry 'cp --help' for more information.\n"); return 1; }
    if (p.rest.length < 2) { c.e(`cp: missing destination file operand after '${p.rest[0]}'\nTry 'cp --help' for more information.\n`); return 1; }
    const dest = p.rest[p.rest.length - 1], srcs = p.rest.slice(0, -1);
    const dabs = normPath(dest, t.cwd), dn = t.fs.get(dabs), destDir = !!dn && dn.type === "dir";
    if (srcs.length > 1 && !destDir) { c.e(`cp: target '${dest}' is not a directory\n`); return 1; }
    const deep = (n) => {
      if (n.type === "file") return t.fs.file(n.content, n.mode);
      const d = t.fs.dir(); d.mode = n.mode;
      for (const [k, v] of n.kids) d.kids.set(k, deep(v));
      return d;
    };
    let st = 0;
    for (const s of srcs) {
      const sabs = normPath(s, t.cwd), sn = t.fs.get(sabs);
      if (!sn) { c.e(`cp: cannot stat '${s}': No such file or directory\n`); st = 1; continue; }
      if (sn.type === "dir" && !rec) { c.e(`cp: -r not specified; omitting directory '${s}'\n`); st = 1; continue; }
      if (sn.type === "file" && !can(sn, "r")) { c.e(`cp: cannot open '${s}' for reading: Permission denied\n`); st = 1; continue; }
      const tabs = destDir ? joinp(dabs, basename(sabs)) : dabs;
      if (tabs === sabs) { c.e(`cp: '${s}' and '${destDir ? dest.replace(/\/$/, "") + "/" + basename(sabs) : dest}' are the same file\n`); st = 1; continue; }
      if (sn.type === "dir" && (tabs + "/").startsWith(sabs + "/")) { c.e(`cp: cannot copy a directory, '${s}', into itself, '${dest}${destDir ? "/" + basename(sabs) : ""}'\n`); st = 1; continue; }
      const pn = t.fs.get(dirname(tabs));
      if (!pn || pn.type !== "dir") { c.e(`cp: cannot create ${sn.type === "dir" ? "directory" : "regular file"} '${dest}': No such file or directory\n`); st = 1; continue; }
      if (!can(pn, "w")) { c.e(`cp: cannot create ${sn.type === "dir" ? "directory" : "regular file"} '${dest}': Permission denied\n`); st = 1; continue; }
      const ex = t.fs.get(tabs);
      if (ex && ex.type === "dir" && sn.type === "file") { c.e(`cp: cannot overwrite directory '${dest}' with non-directory\n`); st = 1; continue; }
      if (ex && ex.type === "file" && sn.type === "file") { if (!can(ex, "w")) { c.e(`cp: cannot create regular file '${dest}': Permission denied\n`); st = 1; continue; } ex.content = sn.content; ex.mtime = t.fs.tick(); }
      else if (ex && ex.type === "dir" && sn.type === "dir") { for (const [k, v] of sn.kids) ex.kids.set(k, deep(v)); ex.mtime = t.fs.tick(); }
      else { pn.kids.set(basename(tabs), deep(sn)); pn.mtime = t.fs.tick(); }
      if (p.f.has("v")) c.w(`'${s}' -> '${dest}'\n`);
    }
    return st;
  },

  mv(t, args, c) {
    const p = parseFlags(args, "ivfn", "mv", c); if (!p) return 1;
    if (p.rest.length < 1) { c.e("mv: missing file operand\nTry 'mv --help' for more information.\n"); return 1; }
    if (p.rest.length < 2) { c.e(`mv: missing destination file operand after '${p.rest[0]}'\nTry 'mv --help' for more information.\n`); return 1; }
    const dest = p.rest[p.rest.length - 1], srcs = p.rest.slice(0, -1);
    const dabs = normPath(dest, t.cwd), dn = t.fs.get(dabs), destDir = !!dn && dn.type === "dir";
    if (srcs.length > 1 && !destDir) { c.e(`mv: target '${dest}' is not a directory\n`); return 1; }
    let st = 0;
    for (const s of srcs) {
      const sabs = normPath(s, t.cwd), sn = t.fs.get(sabs);
      if (!sn) { c.e(`mv: cannot stat '${s}': No such file or directory\n`); st = 1; continue; }
      const tabs = destDir ? joinp(dabs, basename(sabs)) : dabs;
      if (tabs === sabs) { c.e(`mv: '${s}' and '${dest}' are the same file\n`); st = 1; continue; }
      if (sn.type === "dir" && (tabs + "/").startsWith(sabs + "/")) { c.e(`mv: cannot move '${s}' to a subdirectory of itself, '${dest}${destDir ? "/" + basename(sabs) : ""}'\n`); st = 1; continue; }
      const pn = t.fs.get(dirname(tabs));
      if (!pn || pn.type !== "dir") { c.e(`mv: cannot move '${s}' to '${dest}': No such file or directory\n`); st = 1; continue; }
      const ex = t.fs.get(tabs);
      if (ex && ex.type === "dir" && sn.type === "file") { c.e(`mv: cannot overwrite directory '${dest}' with non-directory\n`); st = 1; continue; }
      if (ex && ex.type === "file" && sn.type === "dir") { c.e(`mv: cannot overwrite non-directory '${dest}' with directory '${s}'\n`); st = 1; continue; }
      if (ex && ex.type === "dir" && sn.type === "dir" && ex.kids.size) { c.e(`mv: cannot move '${s}' to '${dest}': Directory not empty\n`); st = 1; continue; }
      const sp = t.fs.get(dirname(sabs));
      sp.kids.delete(basename(sabs)); sp.mtime = t.fs.tick();
      pn.kids.set(basename(tabs), sn); pn.mtime = t.fs.tick();
      if (p.f.has("v")) c.w(`renamed '${s}' -> '${dest}'\n`);
    }
    return st;
  },

  rm(t, args, c) {
    const p = parseFlags(args, "rRfiv", "rm", c); if (!p) return 1;
    if (!p.rest.length) { if (p.f.has("f")) return 0; c.e("rm: missing operand\nTry 'rm --help' for more information.\n"); return 1; }
    let st = 0;
    for (const a of p.rest) {
      const abs = normPath(a, t.cwd), n = t.fs.get(abs), b = a.replace(/\/+$/, "").split("/").pop();
      if (b === "." || b === "..") { c.e(`rm: refusing to remove '.' or '..' directory: skipping '${a}'\n`); st = 1; continue; }
      if (abs === "/") { c.e("rm: it is dangerous to operate recursively on '/'\n"); st = 1; continue; }
      if (!n) { if (!p.f.has("f")) { c.e(`rm: cannot remove '${a}': No such file or directory\n`); st = 1; } continue; }
      if (n.type === "dir" && !p.f.has("r")) { c.e(`rm: cannot remove '${a}': Is a directory\n`); st = 1; continue; }
      const pn = t.fs.get(dirname(abs));
      if (!can(pn, "w")) { c.e(`rm: cannot remove '${a}': Permission denied\n`); st = 1; continue; }
      pn.kids.delete(basename(abs)); pn.mtime = t.fs.tick();
      if (p.f.has("v")) c.w(`removed '${a}'\n`);
    }
    return st;
  },

  rmdir(t, args, c) {
    const p = parseFlags(args, "pv", "rmdir", c); if (!p) return 1;
    if (!p.rest.length) { c.e("rmdir: missing operand\nTry 'rmdir --help' for more information.\n"); return 1; }
    let st = 0;
    for (const a of p.rest) {
      let rel = a.replace(/\/+$/, "") || a;
      for (;;) {
        const abs = normPath(rel, t.cwd), n = t.fs.get(abs);
        const pre = rel === a.replace(/\/+$/, "") ? "failed to remove" : "failed to remove directory";
        if (!n) { c.e(`rmdir: ${pre} '${rel}': No such file or directory\n`); st = 1; break; }
        if (n.type !== "dir") { c.e(`rmdir: ${pre} '${rel}': Not a directory\n`); st = 1; break; }
        if (n.kids.size) { c.e(`rmdir: ${pre} '${rel}': Directory not empty\n`); st = 1; break; }
        const pn = t.fs.get(dirname(abs));
        if (!can(pn, "w")) { c.e(`rmdir: ${pre} '${rel}': Permission denied\n`); st = 1; break; }
        pn.kids.delete(basename(abs)); pn.mtime = t.fs.tick();
        if (p.f.has("v")) c.w(`rmdir: removing directory, '${rel}'\n`);
        if (!p.f.has("p") || !rel.includes("/")) break;
        rel = rel.slice(0, rel.lastIndexOf("/"));
        if (!rel) break;
      }
    }
    return st;
  },

  cat(t, args, c) {
    const p = parseFlags(args, "nAE", "cat", c); if (!p) return 1;
    const out = (txt) => {
      if (p.f.has("n")) { let k = 0; txt = txt.split("\n").map((l, i, arr) => (i === arr.length - 1 && l === "" ? "" : String(++k).padStart(6) + "\t" + l)).join("\n"); }
      c.w(txt);
    };
    if (!p.rest.length) { if (c.stdin !== null && c.stdin !== undefined) out(c.stdin); return 0; }
    let st = 0;
    for (const a of p.rest) {
      if (a === "-") { out(c.stdin || ""); continue; }
      const n = t.fs.get(normPath(a, t.cwd));
      if (!n) { c.e(`cat: ${a}: No such file or directory\n`); st = 1; }
      else if (n.type === "dir") { c.e(`cat: ${a}: Is a directory\n`); st = 1; }
      else if (!can(n, "r")) { c.e(`cat: ${a}: Permission denied\n`); st = 1; }
      else out(n.content);
    }
    return st;
  },

  echo(t, args, c) {
    let nl = true, esc = false, i = 0;
    for (; i < args.length; i++) {
      if (/^-[neE]+$/.test(args[i])) { if (args[i].includes("n")) nl = false; if (args[i].includes("e")) esc = true; if (args[i].includes("E")) esc = false; }
      else break;
    }
    let s = args.slice(i).join(" ");
    if (esc) {
      let stop = false;
      s = s.replace(/\\(n|t|\\|a|b|r|e|c|v|f)/g, (m, k) => {
        if (stop) return "";
        if (k === "c") { stop = true; nl = false; return ""; }
        return { n: "\n", t: "\t", "\\": "\\", a: "\x07", b: "\b", r: "\r", e: "\x1b", v: "\v", f: "\f" }[k];
      });
    }
    c.w(s + (nl ? "\n" : ""));
    return 0;
  },

  head(t, args, c) { return headTail(t, args, c, true); },
  tail(t, args, c) { return headTail(t, args, c, false); },

  chmod(t, args, c) {
    const p = parseFlags(args.map((a) => (/^-[rwxXst+=]/.test(a) && !/^-[Rvc]+$/.test(a) ? "\u0001" + a : a)), "Rvc", "chmod", c); if (!p) return 1;
    const rest = p.rest.map((a) => (a[0] === "\u0001" ? a.slice(1) : a));
    if (rest.length < 1) { c.e("chmod: missing operand\nTry 'chmod --help' for more information.\n"); return 1; }
    if (rest.length < 2) { c.e(`chmod: missing operand after '${rest[0]}'\nTry 'chmod --help' for more information.\n`); return 1; }
    const mode = rest[0]; let st = 0;
    if (applyMode(0, mode, false) === null) { c.e(`chmod: invalid mode: ‘${mode}’\nTry 'chmod --help' for more information.\n`); return 1; }
    const apply = (n) => { n.mode = applyMode(n.mode, mode, n.type === "dir"); if (n.type === "dir" && p.f.has("R")) for (const k of n.kids.values()) apply(k); };
    for (const a of rest.slice(1)) {
      const n = t.fs.get(normPath(a, t.cwd));
      if (!n) { c.e(`chmod: cannot access '${a}': No such file or directory\n`); st = 1; continue; }
      apply(n); n.mtime = n.mtime;
    }
    return st;
  },

  async nano(t, args, c) {
    const files = args.filter((a) => !a.startsWith("-"));
    if (!files.length) { c.e("nano: please give a file name, e.g.  nano notes.txt\n"); return 1; }
    const f = files[0], abs = normPath(f, t.cwd), n = t.fs.get(abs), pn = t.fs.get(dirname(abs));
    if (n && n.type === "dir") { c.e(`Error reading ${f}: ${f} is a directory\n`); return 1; }
    if (n && !can(n, "r")) { c.e(`Error reading ${f}: Permission denied\n`); return 1; }
    if (!pn || pn.type !== "dir") { c.e(`Error: directory '${dirname(f)}' does not exist.\n`); return 1; }
    if (!t.hooks.nano) return 0;
    const r = await t.hooks.nano(f, n ? n.content : "", !!n);
    t.lastNano = r;
    if (r && r.saved) {
      if (n) { if (!can(n, "w")) { c.e(`Error writing ${f}: Permission denied\n`); return 1; } n.content = r.content; n.mtime = t.fs.tick(); }
      else { pn.kids.set(basename(abs), t.fs.file(r.content)); pn.mtime = t.fs.tick(); }
    }
    return 0;
  },

  clear(t, args, c) { c.clear = true; return 0; },
  history(t, args, c) { t.hist.forEach((h, i) => c.w(String(i + 1).padStart(5) + "  " + h + "\n")); return 0; },
  whoami(t, args, c) { c.w("student\n"); return 0; },
  exit(t, args, c) { c.w("logout\n(This is a practice terminal - use Back to Menu to leave.)\n"); return 0; },

  tree(t, args, c) {
    const p = parseFlags(args, "aL", "tree", c); if (!p) return 1;
    const target = p.rest[0] || ".", abs = normPath(target, t.cwd), n = t.fs.get(abs);
    if (!n) { c.e(`${target} [error opening dir]\n\n0 directories, 0 files\n`); return 2; }
    let dirs = 0, files = 0; const lines = [target];
    const walk = (dn, prefix) => {
      const ks = [...dn.kids.entries()].filter(([k]) => p.f.has("a") || k[0] !== ".").sort((a, b) => cmpName(a[0], b[0]));
      ks.forEach(([k, v], i) => {
        const last = i === ks.length - 1;
        lines.push(prefix + (last ? "└── " : "├── ") + k);
        if (v.type === "dir") { dirs++; walk(v, prefix + (last ? "    " : "│   ")); } else files++;
      });
    };
    if (n.type === "dir") walk(n, ""); else files = 1;
    c.w(lines.join("\n") + `\n\n${dirs} director${dirs === 1 ? "y" : "ies"}, ${files} file${files === 1 ? "" : "s"}\n`);
    return 0;
  },

  grep(t, args, c) {
    const p = parseFlags(args, "ivncEF", "grep", c); if (!p) return 2;
    if (!p.rest.length) { c.e("Usage: grep [OPTION]... PATTERNS [FILE]...\n"); return 2; }
    let re;
    try { re = new RegExp(p.f.has("F") ? p.rest[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : p.rest[0], p.f.has("i") ? "i" : ""); } catch (e) { c.e("grep: Invalid regular expression\n"); return 2; }
    const srcs = []; const files = p.rest.slice(1);
    if (!files.length) srcs.push({ name: "", text: c.stdin || "" });
    else for (const f of files) { const n = t.fs.get(normPath(f, t.cwd)); if (!n) c.e(`grep: ${f}: No such file or directory\n`); else if (n.type === "dir") c.e(`grep: ${f}: Is a directory\n`); else srcs.push({ name: files.length > 1 ? f : "", text: n.content }); }
    let any = false;
    for (const s of srcs) {
      const lines = s.text.split("\n"); if (lines[lines.length - 1] === "") lines.pop();
      let cnt = 0;
      lines.forEach((l, i) => {
        if (re.test(l) !== p.f.has("v")) { cnt++; any = true; if (!p.f.has("c")) c.w((s.name ? s.name + ":" : "") + (p.f.has("n") ? i + 1 + ":" : "") + l + "\n"); }
      });
      if (p.f.has("c")) c.w((s.name ? s.name + ":" : "") + cnt + "\n");
    }
    return any ? 0 : 1;
  },

  wc(t, args, c) {
    const p = parseFlags(args, "lwc", "wc", c); if (!p) return 1;
    const show = (txt, name) => {
      const l = (txt.match(/\n/g) || []).length, w = (txt.trim() ? txt.trim().split(/\s+/).length : 0), b = txt.length;
      const f = p.f.size ? p.f : new Set(["l", "w", "c"]);
      const parts = []; if (f.has("l")) parts.push(l); if (f.has("w")) parts.push(w); if (f.has("c")) parts.push(b);
      c.w(parts.join(" ") + (name ? " " + name : "") + "\n");
    };
    if (!p.rest.length) show(c.stdin || "", "");
    else for (const f of p.rest) { const n = t.fs.get(normPath(f, t.cwd)); if (!n || n.type !== "file") c.e(`wc: ${f}: No such file or directory\n`); else show(n.content, f); }
    return 0;
  },

  sort(t, args, c) {
    const p = parseFlags(args, "rnu", "sort", c); if (!p) return 1;
    let txt = c.stdin || "";
    if (p.rest.length) txt = p.rest.map((f) => { const n = t.fs.get(normPath(f, t.cwd)); return n && n.type === "file" ? n.content : ""; }).join("");
    let ls = txt.split("\n"); if (ls[ls.length - 1] === "") ls.pop();
    ls.sort(p.f.has("n") ? (a, b) => parseFloat(a) - parseFloat(b) : (a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0));
    if (p.f.has("r")) ls.reverse();
    if (p.f.has("u")) ls = ls.filter((x, i) => i === 0 || x !== ls[i - 1]);
    if (ls.length) c.w(ls.join("\n") + "\n");
    return 0;
  },

  help(t, args, c) {
    c.w("Practice terminal. Commands you can use:\n  pwd  cd  ls  mkdir  touch  cp  mv  rm  rmdir  cat  echo  head  tail\n  chmod  nano  tree  grep  wc  sort  history  clear\nYou can also use pipes (|), > and >>, && and ;, wildcards (*), {a,b} and ~.\nTip: use the Up/Down arrow keys for history and Tab to complete names.\n");
    return 0;
  }
};

function headTail(t, args, c, isHead) {
  let n = 10; const rest = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "-n" && args[i + 1] !== undefined) { n = parseInt(args[++i], 10); }
    else if (/^-n\d+$/.test(a)) n = parseInt(a.slice(2), 10);
    else if (/^-\d+$/.test(a)) n = parseInt(a.slice(1), 10);
    else if (a[0] === "-" && a.length > 1) { c.e(`${isHead ? "head" : "tail"}: invalid option -- '${a[1]}'\nTry '${isHead ? "head" : "tail"} --help' for more information.\n`); return 1; }
    else rest.push(a);
  }
  if (isNaN(n)) { c.e(`${isHead ? "head" : "tail"}: invalid number of lines\n`); return 1; }
  const doit = (txt) => {
    const ls = txt.split("\n"); const endsNl = ls[ls.length - 1] === ""; if (endsNl) ls.pop();
    const sel = isHead ? ls.slice(0, n) : ls.slice(Math.max(0, ls.length - n));
    if (sel.length) c.w(sel.join("\n") + (isHead && sel.length < ls.length ? "\n" : endsNl || sel.length < ls.length ? "\n" : ""));
  };
  if (!rest.length) { doit(c.stdin || ""); return 0; }
  let st = 0;
  rest.forEach((f, i) => {
    const nd = t.fs.get(normPath(f, t.cwd));
    if (!nd) { c.e(`${isHead ? "head" : "tail"}: cannot open '${f}' for reading: No such file or directory\n`); st = 1; return; }
    if (nd.type === "dir") { c.e(`${isHead ? "head" : "tail"}: error reading '${f}': Is a directory\n`); st = 1; return; }
    if (!can(nd, "r")) { c.e(`${isHead ? "head" : "tail"}: cannot open '${f}' for reading: Permission denied\n`); st = 1; return; }
    if (rest.length > 1) c.w((i ? "\n" : "") + "==> " + f + " <==\n");
    doit(nd.content);
  });
  return st;
}

// Tab completion helper: returns list of candidate completions for the word
function termComplete(t, line) {
  const m = line.match(/(\S*)$/), word = m[1];
  const first = !/\s/.test(line.trim()) && line.trim() === word;
  const slash = word.lastIndexOf("/");
  const dirPart = slash >= 0 ? word.slice(0, slash + 1) : "", base = slash >= 0 ? word.slice(slash + 1) : word;
  if (first && slash < 0) {
    return Object.keys(CMDS).filter((k) => k.startsWith(base)).sort().map((k) => line.slice(0, line.length - word.length) + k + " ");
  }
  const dn = t.fs.get(normPath(dirPart || ".", t.cwd));
  if (!dn || dn.type !== "dir") return [];
  const out = [];
  for (const [k, v] of dn.kids) if (k.startsWith(base) && (base || k[0] !== ".")) out.push(line.slice(0, line.length - word.length) + dirPart + k + (v.type === "dir" ? "/" : " "));
  return out.sort();
}
// ============================================================
//  MINI BASH INTERPRETER (for the shell-scripting console)
//  Supports: variables, read, echo, printf, if/elif/else, while, until,
//  for (list and C-style), case, functions, $(( )), (( )), [ ], [[ ]],
//  $(cmd), pipes, expr, bc, awk (BEGIN only), seq, break/continue/exit.
// ============================================================
class BashError extends Error {}
class ExitEx { constructor(code) { this.code = code; } }
class BreakEx { constructor(n) { this.n = n; } }
class ContinueEx { constructor(n) { this.n = n; } }
class ReturnEx { constructor(code) { this.code = code; } }

// ---------- printf-style formatting (used by printf and awk) ----------
function fmtG(x, p) {
  if (p === undefined) p = 6; if (p === 0) p = 1;
  if (x === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e < -4 || e >= p) {
    let s = x.toExponential(p - 1);
    s = s.replace(/\.?0+e/, "e");
    return s.replace(/e([+-])(\d)$/, "e$10$2");
  }
  return String(parseFloat(x.toPrecision(p)));
}
function sprintfJs(fmt, args, warn) {
  let ai = 0, used = 0;
  const out = fmt.replace(/%([-+ 0#]*)(\d+)?(?:\.(\d+))?([diouxXfFeEgGcs%])/g, (m, flags, width, prec, conv) => {
    if (conv === "%") return "%";
    used++;
    const raw = ai < args.length ? args[ai++] : undefined;
    let s;
    if (conv === "s") { s = raw === undefined ? "" : String(raw); if (prec !== undefined) s = s.slice(0, +prec); }
    else if (conv === "c") s = raw === undefined ? "" : String(raw)[0] || "";
    else {
      let v = raw === undefined ? 0 : Number(raw);
      if (raw !== undefined && (raw === "" || isNaN(v))) { if (warn) warn(String(raw)); v = isNaN(parseFloat(raw)) ? 0 : parseFloat(raw); }
      if ("diouxX".includes(conv)) {
        v = Math.trunc(v);
        s = conv === "x" ? v.toString(16) : conv === "X" ? v.toString(16).toUpperCase() : conv === "o" ? v.toString(8) : String(v);
        if (prec !== undefined) s = s.padStart(+prec, "0");
      } else if (conv === "f" || conv === "F") s = v.toFixed(prec === undefined ? 6 : +prec);
      else if (conv === "e" || conv === "E") { s = v.toExponential(prec === undefined ? 6 : +prec).replace(/e([+-])(\d)$/, "e$10$2"); if (conv === "E") s = s.toUpperCase(); }
      else s = fmtG(v, prec === undefined ? 6 : +prec);
      if (flags.includes("+") && v >= 0) s = "+" + s; else if (flags.includes(" ") && v >= 0) s = " " + s;
    }
    if (width) {
      const w = +width;
      if (flags.includes("-")) s = s.padEnd(w);
      else if (flags.includes("0") && conv !== "s" && conv !== "c") { const neg = /^[+-]/.test(s) ? s[0] : ""; s = neg + s.slice(neg.length).padStart(w - neg.length, "0"); }
      else s = s.padStart(w);
    }
    return s;
  });
  return { text: out, used };
}
function unescapeFmt(s) {
  return s.replace(/\\(n|t|r|\\|a|b|f|v|"|'|0[0-7]{0,2}|x[0-9a-fA-F]{1,2})/g, (m, k) => {
    if (k[0] === "0") return String.fromCharCode(parseInt(k, 8));
    if (k[0] === "x") return String.fromCharCode(parseInt(k.slice(1), 16));
    return { n: "\n", t: "\t", r: "\r", "\\": "\\", a: "\x07", b: "\b", f: "\f", v: "\v", '"': '"', "'": "'" }[k];
  });
}

// ---------- integer arithmetic: $(( )) and (( )) ----------
function arithEval(src, vars) {
  let i = 0; const s = src;
  const ws = () => { while (i < s.length && /\s/.test(s[i])) i++; };
  const fail = (msg, pos) => { throw new BashError(`${src.trim()}: ${msg} (error token is "${s.slice(pos).trim()}")`); };
  const getv = (name) => {
    const v = vars.get(name);
    if (v === undefined || v === "") return 0;
    if (/^\s*[-+]?\d+\s*$/.test(v)) return parseInt(v, 10);
    return 0;
  };
  const BIN = { "||": 1, "&&": 2, "|": 3, "^": 4, "&": 5, "==": 6, "!=": 6, "<=": 7, ">=": 7, "<": 7, ">": 7, "<<": 8, ">>": 8, "+": 9, "-": 9, "*": 10, "/": 10, "%": 10 };
  const OPS = ["||", "&&", "==", "!=", "<=", ">=", "<<", ">>", "|", "^", "&", "<", ">", "+", "-", "*", "/", "%"];
  const peekOp = () => {
    ws();
    if (s.startsWith("**", i)) return "**";
    for (const o of OPS) if (s.startsWith(o, i)) { if (s[i + o.length] === "=" && !["==", "!=", "<=", ">="].includes(o) && !["<", ">"].includes(o) && o.length === 1) return null; return o; }
    return null;
  };
  function assign(lv) {
    ws();
    const m = /^([A-Za-z_]\w*)\s*(=(?!=)|\+=|-=|\*=|\/=|%=|<<=|>>=|&=|\|=|\^=)/.exec(s.slice(i));
    if (m) {
      i += m[0].length;
      const r = assign(lv); if (!lv) return r;
      const cur = getv(m[1]); let v;
      switch (m[2]) {
        case "=": v = r; break; case "+=": v = cur + r; break; case "-=": v = cur - r; break; case "*=": v = cur * r; break;
        case "/=": if (r === 0) fail("division by 0", i - 1); v = Math.trunc(cur / r); break;
        case "%=": if (r === 0) fail("division by 0", i - 1); v = cur % r; break;
        case "<<=": v = cur << r; break; case ">>=": v = cur >> r; break; case "&=": v = cur & r; break; case "|=": v = cur | r; break; default: v = cur ^ r;
      }
      vars.set(m[1], String(v)); return v;
    }
    return ternary(lv);
  }
  function ternary(lv) {
    const c = bin(1, lv); ws();
    if (s[i] === "?") {
      i++; const a = assign(lv && c !== 0); ws();
      if (s[i] !== ":") fail("expression expected", i);
      i++; const b = assign(lv && c === 0);
      return c !== 0 ? a : b;
    }
    return c;
  }
  function bin(level, lv) {
    if (level > 10) return pow(lv);
    let left = bin(level + 1, lv);
    for (;;) {
      const op = peekOp();
      if (!op || op === "**" || BIN[op] !== level) return left;
      const opPos = i; i += op.length;
      let right;
      if (op === "&&") { right = bin(level + 1, lv && left !== 0); left = left !== 0 && right !== 0 ? 1 : 0; continue; }
      if (op === "||") { right = bin(level + 1, lv && left === 0); left = left !== 0 || right !== 0 ? 1 : 0; continue; }
      right = bin(level + 1, lv);
      switch (op) {
        case "|": left = left | right; break; case "^": left = left ^ right; break; case "&": left = left & right; break;
        case "==": left = left === right ? 1 : 0; break; case "!=": left = left !== right ? 1 : 0; break;
        case "<=": left = left <= right ? 1 : 0; break; case ">=": left = left >= right ? 1 : 0; break;
        case "<": left = left < right ? 1 : 0; break; case ">": left = left > right ? 1 : 0; break;
        case "<<": left = left << right; break; case ">>": left = left >> right; break;
        case "+": left = left + right; break; case "-": left = left - right; break; case "*": left = left * right; break;
        case "/": if (right === 0) { if (lv) fail("division by 0", opPos + 1 + (s.slice(opPos + 1).length - s.slice(opPos + 1).trimStart().length)); left = 0; } else left = Math.trunc(left / right); break;
        case "%": if (right === 0) { if (lv) fail("division by 0", opPos + 1 + (s.slice(opPos + 1).length - s.slice(opPos + 1).trimStart().length)); left = 0; } else left = left % right; break;
      }
    }
  }
  function pow(lv) {
    const base = unary(lv); ws();
    if (s.startsWith("**", i)) { i += 2; const e = pow(lv); return Math.pow(base, e); }
    return base;
  }
  function unary(lv) {
    ws();
    if (s.startsWith("++", i) || s.startsWith("--", i)) {
      const d = s[i] === "+" ? 1 : -1; i += 2; ws();
      const m = /^[A-Za-z_]\w*/.exec(s.slice(i)); if (!m) fail("operand expected", i);
      i += m[0].length; const v = getv(m[0]) + d; if (lv) vars.set(m[0], String(v)); return v;
    }
    const c = s[i];
    if (c === "+") { i++; return unary(lv); }
    if (c === "-") { i++; return -unary(lv); }
    if (c === "!") { i++; return unary(lv) === 0 ? 1 : 0; }
    if (c === "~") { i++; return ~unary(lv); }
    return primary(lv);
  }
  function primary(lv) {
    ws();
    if (i >= s.length) fail("syntax error: operand expected", i);
    if (s[i] === "(") {
      i++; const v = assign(lv); ws();
      if (s[i] !== ")") fail("syntax error: missing `)'", i);
      i++; return v;
    }
    let m = /^(0[xX][0-9a-fA-F]+|\d+)/.exec(s.slice(i));
    if (m) {
      const tok = m[0], start = i; i += tok.length;
      if (s[i] === ".") fail("syntax error: invalid arithmetic operator", i);
      if (/[A-Za-z_]/.test(s[i] || "")) fail("value too great for base", start);
      if (/^0[xX]/.test(tok)) return parseInt(tok, 16);
      if (/^0\d+$/.test(tok)) { if (/[89]/.test(tok)) fail("value too great for base", start); return parseInt(tok, 8); }
      return parseInt(tok, 10);
    }
    m = /^[A-Za-z_]\w*/.exec(s.slice(i));
    if (m) {
      i += m[0].length; let v = getv(m[0]); ws();
      if (s.startsWith("++", i)) { i += 2; if (lv) vars.set(m[0], String(v + 1)); return v; }
      if (s.startsWith("--", i)) { i += 2; if (lv) vars.set(m[0], String(v - 1)); return v; }
      return v;
    }
    fail("syntax error: operand expected", i);
  }
  if (!s.trim()) return 0;
  let v = assign(true); ws();
  while (s[i] === ",") { i++; v = assign(true); ws(); }
  if (i < s.length) fail("syntax error in expression", i);
  return v;
}

// ---------- bc ----------
const P10 = (n) => 10n ** BigInt(n);
function bcRun(input, lib) {
  let scale = lib ? 20 : 0; const vars = {}; let out = "", err = "";
  const parseNum = (str) => {
    const [a, b = ""] = str.split(".");
    return { v: BigInt((a || "0") + b), s: b.length };
  };
  const trunc = (x, s) => (x.s <= s ? x : { v: x.v / P10(x.s - s), s });
  const align = (a, b) => { const s = Math.max(a.s, b.s); return [a.v * P10(s - a.s), b.v * P10(s - b.s), s]; };
  const add = (a, b) => { const [x, y, s] = align(a, b); return { v: x + y, s }; };
  const sub = (a, b) => { const [x, y, s] = align(a, b); return { v: x - y, s }; };
  const mul = (a, b) => { const full = { v: a.v * b.v, s: a.s + b.s }; return trunc(full, Math.min(a.s + b.s, Math.max(scale, a.s, b.s))); };
  const div = (a, b) => {
    if (b.v === 0n) throw new Error("Runtime error (func=(main), adr=0): Divide by zero");
    const q = (a.v * P10(scale + b.s)) / (b.v * P10(a.s));
    return { v: q, s: scale };
  };
  const mod = (a, b) => { if (b.v === 0n) throw new Error("Runtime error (func=(main), adr=0): Divide by zero"); const q = div(a, b); return sub(a, mul(q, b)); };
  const powr = (a, b) => {
    const e = b.v / P10(b.s); let r = { v: 1n, s: 0 }; const n = e < 0n ? -e : e;
    for (let k = 0n; k < n; k++) { const full = { v: r.v * a.v, s: r.s + a.s }; r = trunc(full, Math.min(r.s + a.s, Math.max(scale, a.s))); if (k > 5000n) break; }
    return e < 0n ? div({ v: 1n, s: 0 }, r) : r;
  };
  const isqrt = (n) => { if (n < 2n) return n; let x = n, y = (x + 1n) / 2n; while (y < x) { x = y; y = (x + n / x) / 2n; } return x; };
  const isZero = (x) => x.v === 0n;
  const bool = (b) => ({ v: b ? 1n : 0n, s: 0 });
  const cmp = (a, b) => { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; };

  function evalExpr(text) {
    let i = 0; const s = text;
    const ws = () => { while (i < s.length && /\s/.test(s[i])) i++; };
    const syntax = () => { throw new Error("(standard_in) 1: syntax error"); };
    function orE() { let l = andE(); for (;;) { ws(); if (s.startsWith("||", i)) { i += 2; const r = andE(); l = bool(!isZero(l) || !isZero(r)); } else return l; } }
    function andE() { let l = notE(); for (;;) { ws(); if (s.startsWith("&&", i)) { i += 2; const r = notE(); l = bool(!isZero(l) && !isZero(r)); } else return l; } }
    function notE() { ws(); if (s[i] === "!" && s[i + 1] !== "=") { i++; return bool(isZero(notE())); } return rel(); }
    function rel() {
      const l = addE(); ws();
      const m = /^(<=|>=|==|!=|<|>)/.exec(s.slice(i));
      if (m) { i += m[0].length; const r = addE(); const c = cmp(l, r); return bool(m[0] === "<" ? c < 0 : m[0] === ">" ? c > 0 : m[0] === "<=" ? c <= 0 : m[0] === ">=" ? c >= 0 : m[0] === "==" ? c === 0 : c !== 0); }
      return l;
    }
    function addE() { let l = mulE(); for (;;) { ws(); if (s[i] === "+") { i++; l = add(l, mulE()); } else if (s[i] === "-") { i++; l = sub(l, mulE()); } else return l; } }
    function mulE() { let l = powE(); for (;;) { ws(); if (s[i] === "*") { i++; l = mul(l, powE()); } else if (s[i] === "/") { i++; l = div(l, powE()); } else if (s[i] === "%") { i++; l = mod(l, powE()); } else return l; } }
    function powE() { const b = unE(); ws(); if (s[i] === "^") { i++; return powr(b, powE()); } return b; }
    function unE() { ws(); if (s[i] === "-") { i++; const x = unE(); return { v: -x.v, s: x.s }; } if (s[i] === "+") { i++; return unE(); } return prim(); }
    function prim() {
      ws();
      if (s[i] === "(") { i++; const v = orE(); ws(); if (s[i] !== ")") syntax(); i++; return v; }
      let m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (m) { i += m[0].length; return parseNum(m[0]); }
      m = /^([a-z_][a-z_0-9]*)\s*\(/.exec(s.slice(i));
      if (m) {
        const fn = m[1]; i += m[0].length; const a = orE(); ws(); if (s[i] !== ")") syntax(); i++;
        if (fn === "sqrt") {
          if (a.v < 0n) throw new Error("Runtime error (func=(main), adr=0): negative number");
          const sc = Math.max(scale, a.s);
          return { v: isqrt(a.v * P10(2 * sc - a.s)), s: sc };
        }
        if (fn === "length") return { v: BigInt(a.v.toString().length), s: 0 };
        if (fn === "scale") return { v: BigInt(a.s), s: 0 };
        throw new Error("(standard_in) 1: Function " + fn + " not defined");
      }
      m = /^[a-z_][a-z_0-9]*/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        if (m[0] === "scale") return { v: BigInt(scale), s: 0 };
        return vars[m[0]] || { v: 0n, s: 0 };
      }
      syntax();
    }
    const v = orE(); ws(); if (i < s.length) syntax();
    return v;
  }
  const fmtNum = (x) => {
    if (x.v === 0n) return "0";
    const neg = x.v < 0n; let d = (neg ? -x.v : x.v).toString();
    if (x.s > 0) { d = d.padStart(x.s + 1, "0"); const ip = d.slice(0, d.length - x.s), fp = d.slice(d.length - x.s); d = (ip === "0" ? "" : ip) + "." + fp; }
    return (neg ? "-" : "") + d;
  };
  try {
    for (let line of input.split(/[\n;]/)) {
      line = line.trim(); if (!line) continue;
      if (line === "quit" || line === "halt") break;
      let m;
      if ((m = /^scale\s*=\s*(.+)$/.exec(line))) { scale = Number(evalExpr(m[1]).v / P10(evalExpr(m[1]).s)); continue; }
      if ((m = /^([a-z_][a-z_0-9]*)\s*=(?!=)\s*(.+)$/.exec(line))) { vars[m[1]] = evalExpr(m[2]); continue; }
      out += fmtNum(evalExpr(line)) + "\n";
    }
  } catch (e) { err += e.message + "\n"; }
  return { out, err };
}

// ---------- awk (BEGIN { ... } only) ----------
function awkRun(prog, assigns) {
  const vars = new Map(Object.entries(assigns || {}));
  let out = "";
  const m = /^\s*BEGIN\s*\{([\s\S]*)\}\s*$/.exec(prog);
  if (!m) throw new Error("awk: this practice console only supports  awk 'BEGIN { ... }'  programs");
  const body = m[1];
  const toks = [];
  const re = /\s*("(?:[^"\\]|\\.)*"|\d+\.?\d*|\.\d+|[A-Za-z_]\w*|<=|>=|==|!=|&&|\|\||[-+*\/%^(),;<>=!?:{}])/y;
  let pos = 0, mm;
  while (pos < body.length) { re.lastIndex = pos; mm = re.exec(body); if (!mm) { if (/^\s*$/.test(body.slice(pos))) break; throw new Error("awk: syntax error near '" + body.slice(pos, pos + 8).trim() + "'"); } toks.push(mm[1]); pos = re.lastIndex; }
  let ti = 0; const peek = () => toks[ti], next = () => toks[ti++];
  const num = (v) => (typeof v === "number" ? v : isNaN(parseFloat(v)) ? 0 : parseFloat(v));
  const str = (v) => (typeof v === "number" ? (Number.isInteger(v) ? String(v) : fmtG(v, 6)) : String(v));
  const truthy = (v) => (typeof v === "number" ? v !== 0 : v !== "");
  function expr() { return tern(); }
  function tern() { const c = orx(); if (peek() === "?") { next(); const a = expr(); if (next() !== ":") throw new Error("awk: syntax error"); const b = expr(); return truthy(c) ? a : b; } return c; }
  function orx() { let l = andx(); while (peek() === "||") { next(); const r = andx(); l = truthy(l) || truthy(r) ? 1 : 0; } return l; }
  function andx() { let l = cmpx(); while (peek() === "&&") { next(); const r = cmpx(); l = truthy(l) && truthy(r) ? 1 : 0; } return l; }
  function cmpx() { const l = cat(); const o = peek(); if (["<", ">", "<=", ">=", "==", "!="].includes(o)) { next(); const r = cat(); const a = typeof l === "number" && typeof r === "number" ? [l, r] : [str(l), str(r)]; return (o === "<" ? a[0] < a[1] : o === ">" ? a[0] > a[1] : o === "<=" ? a[0] <= a[1] : o === ">=" ? a[0] >= a[1] : o === "==" ? a[0] === a[1] : a[0] !== a[1]) ? 1 : 0; } return l; }
  function startsPrimary(t) { return t !== undefined && (t[0] === '"' || /^[\d.A-Za-z_(]/.test(t)); }
  function cat() { let l = add(); while (startsPrimary(peek())) { const r = add(); l = str(l) + str(r); } return l; }
  function add() { let l = mul(); for (;;) { const o = peek(); if (o === "+") { next(); l = num(l) + num(mul()); } else if (o === "-") { next(); l = num(l) - num(mul()); } else return l; } }
  function mul() { let l = pw(); for (;;) { const o = peek(); if (o === "*") { next(); l = num(l) * num(pw()); } else if (o === "/") { next(); const r = num(pw()); if (r === 0) throw new Error("awk: division by zero"); l = num(l) / r; } else if (o === "%") { next(); l = num(l) % num(pw()); } else return l; } }
  function pw() { const b = un(); if (peek() === "^") { next(); return Math.pow(num(b), num(pw())); } return b; }
  function un() { const o = peek(); if (o === "-") { next(); return -num(un()); } if (o === "+") { next(); return num(un()); } if (o === "!") { next(); return truthy(un()) ? 0 : 1; } return prim(); }
  function prim() {
    const t = next();
    if (t === undefined) throw new Error("awk: syntax error");
    if (t === "(") { const v = expr(); if (next() !== ")") throw new Error("awk: syntax error"); return v; }
    if (t[0] === '"') return unescapeFmt(t.slice(1, -1));
    if (/^[\d.]/.test(t)) return parseFloat(t);
    if (peek() === "(" && ["int", "sqrt", "sin", "cos", "exp", "log", "length", "toupper", "tolower"].includes(t)) {
      next(); const a = expr(); if (next() !== ")") throw new Error("awk: syntax error");
      return t === "int" ? Math.trunc(num(a)) : t === "sqrt" ? Math.sqrt(num(a)) : t === "sin" ? Math.sin(num(a)) : t === "cos" ? Math.cos(num(a)) : t === "exp" ? Math.exp(num(a)) : t === "log" ? Math.log(num(a)) : t === "length" ? str(a).length : t === "toupper" ? str(a).toUpperCase() : str(a).toLowerCase();
    }
    if (peek() === "=" ) { next(); const v = expr(); vars.set(t, v); return v; }
    const v = vars.get(t); return v === undefined ? "" : (/^-?\d+\.?\d*$/.test(String(v)) && typeof v === "string" ? parseFloat(v) : v);
  }
  function stmt() {
    const t = peek();
    if (t === ";" ) { next(); return; }
    if (t === "{") { next(); while (peek() !== "}" && peek() !== undefined) stmt(); next(); return; }
    if (t === "print") {
      next(); const parts = [];
      if (peek() !== ";" && peek() !== "}" && peek() !== undefined) { parts.push(str(expr())); while (peek() === ",") { next(); parts.push(str(expr())); } }
      out += parts.join(" ") + "\n"; return;
    }
    if (t === "printf") {
      next(); const f = str(expr()); const args = [];
      while (peek() === ",") { next(); args.push(expr()); }
      out += sprintfJs(f, args).text; return;
    }
    if (t === "if") {
      next(); if (next() !== "(") throw new Error("awk: syntax error"); const c = expr(); if (next() !== ")") throw new Error("awk: syntax error");
      const saveOut = out; if (truthy(c)) stmt(); else { const o2 = out; stmt(); out = o2; } if (peek() === "else") { next(); if (truthy(c)) { const o3 = out; stmt(); out = o3; } else stmt(); }
      return;
    }
    if (/^[A-Za-z_]\w*$/.test(t)) { next(); if (peek() === "=") { next(); vars.set(t, expr()); return; } ti--; }
    expr();
  }
  while (ti < toks.length) stmt();
  return out;
}

// ---------- lexer ----------
function matchParen(s, i) {
  // s[i] === "(" ; returns index of the matching ")"
  let d = 0;
  for (let j = i; j < s.length; j++) {
    const ch = s[j];
    if (ch === "\\") { j++; continue; }
    if (ch === "'") { const k = s.indexOf("'", j + 1); if (k < 0) break; j = k; continue; }
    if (ch === '"') { j++; while (j < s.length && s[j] !== '"') { if (s[j] === "\\") j++; j++; } continue; }
    if (ch === "(") d++;
    else if (ch === ")") { d--; if (d === 0) return j; }
  }
  throw new BashError("syntax error: unexpected end of file (missing `)')");
}
function parseDollar(s, i, q) {
  // s[i] === "$" ; returns {part, next} or null
  const c = s[i + 1];
  if (c === "(") {
    const e = matchParen(s, i + 1);
    if (s[i + 2] === "(" && s[e - 1] === ")") return { part: { k: "arith", expr: s.slice(i + 3, e - 1), q }, next: e + 1 };
    return { part: { k: "cmd", code: s.slice(i + 2, e), q }, next: e + 1 };
  }
  if (c === "{") {
    const e = s.indexOf("}", i + 2);
    if (e < 0) throw new BashError("syntax error: bad substitution");
    const inner = s.slice(i + 2, e);
    let m;
    if ((m = /^#(\w+)$/.exec(inner))) return { part: { k: "var", name: m[1], len: true, q }, next: e + 1 };
    if ((m = /^(\w+):?([-=+])(.*)$/.exec(inner))) return { part: { k: "var", name: m[1], mod: m[2], arg: m[3], colon: inner.includes(":"), q }, next: e + 1 };
    if ((m = /^(\w+|[?#@*$])$/.exec(inner))) return { part: { k: "var", name: m[1], q }, next: e + 1 };
    throw new BashError("${" + inner + "}: bad substitution");
  }
  if (c !== undefined && /[A-Za-z_]/.test(c)) { const m = /^\w+/.exec(s.slice(i + 1)); return { part: { k: "var", name: m[0], q }, next: i + 1 + m[0].length }; }
  if (c !== undefined && /[0-9?#@*$!]/.test(c)) return { part: { k: "var", name: c, q }, next: i + 2 };
  return null;
}
function dqParts(raw) {
  const parts = []; let lit = "", i = 0;
  const pushLit = () => { if (lit) { parts.push({ k: "lit", s: lit, q: "d" }); lit = ""; } };
  while (i < raw.length) {
    const c = raw[i];
    if (c === "\\" && i + 1 < raw.length && "$`\"\\\n".includes(raw[i + 1])) { if (raw[i + 1] !== "\n") lit += raw[i + 1]; i += 2; continue; }
    if (c === "$") { const r = parseDollar(raw, i, "d"); if (r) { pushLit(); parts.push(r.part); i = r.next; continue; } }
    if (c === "`") { const e = raw.indexOf("`", i + 1); if (e > 0) { pushLit(); parts.push({ k: "cmd", code: raw.slice(i + 1, e), q: "d" }); i = e + 1; continue; } }
    lit += c; i++;
  }
  pushLit();
  return parts;
}

function bashLex(src) {
  const toks = []; let i = 0, line = 1, cur = null, inDbl = false, atStart = true;
  const n = src.length;
  const START_KW = new Set(["if", "then", "elif", "else", "do", "while", "until", "!", "{"]);
  const wordText = (parts) => (parts.length === 1 && parts[0].k === "lit" && parts[0].q === "n" ? parts[0].s : null);
  const flush = () => {
    if (!cur) return;
    const txt = wordText(cur);
    toks.push({ t: "w", parts: cur, line });
    if (txt === "[[") inDbl = true; else if (txt === "]]") inDbl = false;
    atStart = txt !== null && START_KW.has(txt);
    cur = null;
  };
  const push = (p) => { if (!cur) cur = []; cur.push(p); };
  const addLit = (s) => { if (!cur) cur = []; const l = cur[cur.length - 1]; if (l && l.k === "lit" && l.q === "n") l.s += s; else cur.push({ k: "lit", s, q: "n" }); };
  const op = (v) => { flush(); toks.push({ t: "o", v, line }); atStart = ["\n", ";", ";;", "&&", "||", "|", "(", "&"].includes(v); };
  while (i < n) {
    const c = src[i];
    if (c === " " || c === "\t" || c === "\r") { flush(); i++; continue; }
    if (c === "\\" && src[i + 1] === "\n") { i += 2; line++; continue; }
    if (c === "#" && !cur) { while (i < n && src[i] !== "\n") i++; continue; }
    if (c === "\n") { op("\n"); line++; i++; continue; }
    if (c === "'") {
      const j = src.indexOf("'", i + 1);
      if (j < 0) throw new BashError(`line ${line}: unexpected EOF while looking for matching \`''`);
      push({ k: "lit", s: src.slice(i + 1, j), q: "s" }); line += (src.slice(i, j).match(/\n/g) || []).length; i = j + 1; continue;
    }
    if (c === '"') {
      let j = i + 1;
      while (j < n && src[j] !== '"') {
        if (src[j] === "\\") { j += 2; continue; }
        if (src[j] === "$" && src[j + 1] === "(") { j = matchParen(src, j + 1) + 1; continue; }
        j++;
      }
      if (j >= n) throw new BashError(`line ${line}: unexpected EOF while looking for matching \`"'`);
      const raw = src.slice(i + 1, j);
      const ps = dqParts(raw);
      if (!ps.length) push({ k: "lit", s: "", q: "d" }); else ps.forEach(push);
      line += (raw.match(/\n/g) || []).length; i = j + 1; continue;
    }
    if (c === "\\") { if (i + 1 < n) push({ k: "lit", s: src[i + 1], q: "s" }); i += 2; continue; }
    if (c === "$") {
      const r = parseDollar(src, i, "n");
      if (r) { push(r.part); i = r.next; continue; }
      addLit("$"); i++; continue;
    }
    if (c === "`") {
      const e = src.indexOf("`", i + 1);
      if (e < 0) throw new BashError(`line ${line}: unexpected EOF while looking for matching \`\`'`);
      push({ k: "cmd", code: src.slice(i + 1, e), q: "n" }); i = e + 1; continue;
    }
    if (!cur && src.startsWith("((", i)) {
      const last = toks[toks.length - 1];
      const afterFor = last && last.t === "w" && wordText(last.parts) === "for";
      if (atStart || afterFor) {
        let d = 0, j = i + 2, end = -1;
        for (; j < n; j++) { if (src[j] === "(") d++; else if (src[j] === ")") { if (d === 0 && src[j + 1] === ")") { end = j; break; } d--; } }
        if (end < 0) throw new BashError(`line ${line}: syntax error: unexpected end of file (missing \`))')`);
        const inner = src.slice(i + 2, end);
        if (afterFor) toks.push({ t: "cfor", parts: inner.split(";"), line }); else toks.push({ t: "arith", expr: inner, line });
        line += (inner.match(/\n/g) || []).length;
        atStart = false; i = end + 2; continue;
      }
    }
    if (inDbl && c === ";") { op(";"); i++; continue; }
    if (!inDbl) {
      const three = src.slice(i, i + 3), two = src.slice(i, i + 2);
      if (three === "<<<") { op("<<<"); i += 3; continue; }
      if (two === "&&" || two === "||" || two === ";;" || two === ">>") { op(two); i += 2; continue; }
      if (c === "2" && !cur && src[i + 1] === ">" && src[i + 2] !== ">") { op("2>"); i += 2; continue; }
      if ("|;&()<>".includes(c)) { op(c); i++; continue; }
    }
    addLit(c); i++;
  }
  flush();
  return toks;
}

// ---------- parser ----------
class BashParser {
  constructor(toks) { this.t = toks; this.i = 0; }
  peek(k = 0) { return this.t[this.i + k]; }
  isOp(v, k = 0) { const x = this.peek(k); return !!x && x.t === "o" && x.v === v; }
  kwOf(tok) { return tok && tok.t === "w" && tok.parts.length === 1 && tok.parts[0].k === "lit" && tok.parts[0].q === "n" ? tok.parts[0].s : null; }
  kw(k) { return this.kwOf(this.peek()) === k; }
  err(tok) {
    const what = !tok ? "end of file" : tok.t === "o" ? (tok.v === "\n" ? "newline" : tok.v) : (this.kwOf(tok) ?? "word");
    return new BashError(`line ${tok ? tok.line : "?"}: syntax error near unexpected token \`${what}'`);
  }
  expectKw(k) { if (!this.kw(k)) { const x = this.peek(); throw x ? this.err(x) : new BashError(`syntax error: unexpected end of file (expected \`${k}')`); } this.i++; }
  skipSep() { while (this.peek() && this.peek().t === "o" && (this.peek().v === "\n" || this.peek().v === ";")) this.i++; }
  skipNl() { while (this.isOp("\n")) this.i++; }
  stopHere(stops) {
    const x = this.peek(); if (!x) return true;
    if (x.t === "o") return (x.v === ")" || x.v === ";;") && stops.has(x.v);
    const k = this.kwOf(x); return k !== null && stops.has(k);
  }
  parseProgram() {
    // Like bash: commands before a syntax error are still run.
    const items = [];
    try {
      for (;;) {
        this.skipSep();
        if (!this.peek()) break;
        items.push(this.parseAndOr());
        const s = this.peek();
        if (s && s.t === "o" && (s.v === "\n" || s.v === ";" || s.v === "&")) { this.i++; continue; }
        if (!s) break;
        throw this.err(s);
      }
    } catch (e) { if (e instanceof BashError) { items.error = e; } else throw e; }
    return items;
  }
  parseList(stops) {
    const items = [];
    for (;;) {
      this.skipSep();
      if (!this.peek() || this.stopHere(stops)) break;
      items.push(this.parseAndOr());
      const s = this.peek();
      if (s && s.t === "o" && (s.v === "\n" || s.v === ";" || s.v === "&")) { this.i++; continue; }
      if (!s || this.stopHere(stops)) break;
      throw this.err(s);
    }
    return items;
  }
  parseAndOr() {
    let left = this.parsePipeline();
    while (this.isOp("&&") || this.isOp("||")) {
      const o = this.peek().v; this.i++; this.skipNl();
      const right = this.parsePipeline();
      left = { type: o === "&&" ? "and" : "or", l: left, r: right };
    }
    return left;
  }
  parsePipeline() {
    let neg = false;
    if (this.kw("!")) { neg = true; this.i++; }
    const cmds = [this.parseCommand()];
    while (this.isOp("|")) { this.i++; this.skipNl(); cmds.push(this.parseCommand()); }
    if (cmds.length === 1 && !neg) return cmds[0];
    return { type: "pipe", cmds, neg };
  }
  parseRedirs(node) {
    node.redirs = node.redirs || [];
    while (this.peek() && this.peek().t === "o" && [">", ">>", "<", "<<<", "2>"].includes(this.peek().v)) {
      const o = this.next().v; const tg = this.peek();
      if (!tg || tg.t !== "w") throw this.err(tg);
      this.i++; node.redirs.push({ op: o, target: tg.parts });
    }
    return node;
  }
  next() { return this.t[this.i++]; }
  parseCommand() {
    const t = this.peek();
    if (!t) throw this.err(t);
    if (t.t === "arith") { this.i++; return this.parseRedirs({ type: "arith", expr: t.expr, line: t.line }); }
    if (t.t === "o" && t.v === "(") {
      this.i++; const body = this.parseList(new Set([")"]));
      if (!this.isOp(")")) throw this.err(this.peek()); this.i++;
      return this.parseRedirs({ type: "group", body });
    }
    if (t.t === "o") throw this.err(t);
    const k = this.kwOf(t);
    if (k === "{") { this.i++; const body = this.parseList(new Set(["}"])); this.expectKw("}"); return this.parseRedirs({ type: "group", body }); }
    if (k === "if") return this.parseRedirs(this.parseIf());
    if (k === "while" || k === "until") return this.parseRedirs(this.parseWhile());
    if (k === "for") return this.parseRedirs(this.parseFor());
    if (k === "case") return this.parseRedirs(this.parseCase());
    if (k === "[[") return this.parseRedirs(this.parseDbl());
    if (k === "function") {
      this.i++; const nm = this.kwOf(this.peek()); this.i++;
      if (this.isOp("(") && this.isOp(")", 1)) this.i += 2;
      this.skipNl(); return { type: "fn", name: nm, body: this.parseCommand() };
    }
    if (k !== null && ["then", "elif", "else", "fi", "do", "done", "esac", "}"].includes(k)) throw this.err(t);
    if (t.t === "w" && this.isOp("(", 1) && this.isOp(")", 2) && k !== null) {
      this.i += 3; this.skipNl(); return { type: "fn", name: k, body: this.parseCommand() };
    }
    return this.parseSimple();
  }
  parseIf() {
    this.i++;
    const clauses = []; let els = null;
    let cond = this.parseList(new Set(["then"])); this.expectKw("then");
    let body = this.parseList(new Set(["elif", "else", "fi"])); clauses.push({ cond, body });
    while (this.kw("elif")) { this.i++; cond = this.parseList(new Set(["then"])); this.expectKw("then"); body = this.parseList(new Set(["elif", "else", "fi"])); clauses.push({ cond, body }); }
    if (this.kw("else")) { this.i++; els = this.parseList(new Set(["fi"])); }
    this.expectKw("fi");
    return { type: "if", clauses, els };
  }
  parseWhile() {
    const until = this.kw("until"); this.i++;
    const cond = this.parseList(new Set(["do"])); this.expectKw("do");
    const body = this.parseList(new Set(["done"])); this.expectKw("done");
    return { type: "while", until, cond, body };
  }
  parseFor() {
    this.i++;
    const line = this.peek() ? this.peek().line : 0;
    if (this.peek() && this.peek().t === "cfor") {
      const c = this.next(); this.skipSep(); this.expectKw("do");
      const body = this.parseList(new Set(["done"])); this.expectKw("done");
      return { type: "cfor", init: c.parts[0] || "", cond: c.parts[1] || "", step: c.parts[2] || "", body, line };
    }
    const vt = this.next(); const name = this.kwOf(vt);
    if (name === null) throw this.err(vt);
    this.skipNl();
    let words = null;
    if (this.kw("in")) {
      this.i++; words = [];
      while (this.peek() && this.peek().t === "w") words.push(this.next().parts);
    }
    this.skipSep(); this.expectKw("do");
    const body = this.parseList(new Set(["done"])); this.expectKw("done");
    return { type: "for", name, words, body, line };
  }
  parseCase() {
    this.i++;
    const st = this.next(); if (!st || st.t !== "w") throw this.err(st);
    this.skipNl(); this.expectKw("in"); this.skipSep();
    const clauses = [];
    while (!this.kw("esac")) {
      if (!this.peek()) throw new BashError("syntax error: unexpected end of file (missing `esac')");
      if (this.isOp("(")) this.i++;
      const pats = [];
      for (;;) {
        const w = this.next(); if (!w || w.t !== "w") throw this.err(w);
        pats.push(w.parts);
        if (this.isOp("|")) { this.i++; continue; }
        break;
      }
      if (!this.isOp(")")) throw this.err(this.peek()); this.i++;
      const body = this.parseList(new Set([";;", "esac"]));
      if (this.isOp(";;")) this.i++;
      this.skipSep();
      clauses.push({ pats, body });
    }
    this.i++;
    return { type: "case", subject: st.parts, clauses };
  }
  parseDbl() {
    const line = this.peek().line; this.i++;
    const words = [];
    while (this.peek() && !this.kw("]]")) {
      const x = this.next();
      if (x.t !== "w") throw this.err(x);
      words.push(x.parts);
    }
    if (!this.peek()) throw new BashError("syntax error: unexpected end of file (missing `]]')");
    this.i++;
    return { type: "dbl", words, line };
  }
  parseSimple() {
    const node = { type: "simple", assigns: [], words: [], redirs: [], line: this.peek().line };
    for (;;) {
      const x = this.peek();
      if (!x) break;
      if (x.t === "o") {
        if ([">", ">>", "<", "<<<", "2>"].includes(x.v)) {
          this.i++; const tg = this.peek();
          if (!tg || tg.t !== "w") throw this.err(tg);
          this.i++; node.redirs.push({ op: x.v, target: tg.parts }); continue;
        }
        break;
      }
      if (x.t !== "w") break;
      this.i++;
      if (!node.words.length) {
        const p0 = x.parts[0];
        const m = p0 && p0.k === "lit" && p0.q === "n" ? /^([A-Za-z_]\w*)=([\s\S]*)$/.exec(p0.s) : null;
        if (m) {
          const vparts = x.parts.slice(1);
          if (m[2] !== "") vparts.unshift({ k: "lit", s: m[2], q: "n" });
          node.assigns.push({ name: m[1], value: vparts }); continue;
        }
      }
      node.words.push(x.parts);
    }
    return node;
  }
}

// ---------- in-memory file system for scripts ----------
function memFs() {
  const files = new Map();
  return {
    read: (p) => (files.has(p) ? files.get(p) : null),
    write: (p, s, append) => { if (p.includes("/") && p !== "/dev/null") return false; if (p === "/dev/null") return true; files.set(p, append && files.has(p) ? files.get(p) + s : s); return true; },
    exists: (p) => files.has(p), isDir: () => false, isFile: (p) => files.has(p),
    list: () => [...files.keys()].filter((k) => k[0] !== ".").sort(), cwd: () => "/home/student"
  };
}

// ============================================================
class BashRunner {
  constructor(io) {
    this.io = io; this.vars = new Map(); this.fns = new Map();
    this.args = io.args || []; this.name = io.name || "script.sh";
    this.fs = io.fs || memFs(); this.status = 0; this.steps = 0; this.stopped = false; this.depth = 0;
  }
  stop() { this.stopped = true; }
  async run(code) {
    let ast;
    try { ast = new BashParser(bashLex(code)).parseProgram(); }
    catch (e) { if (e instanceof BashError) { this.io.write(`${this.name}: ${e.message}\n`); return 2; } throw e; }
    const ctx = { out: (s) => this.io.write(s), err: (s) => this.io.write(s), stdin: null };
    try { await this.execList(ast, ctx); if (ast.error) { this.io.write(`${this.name}: ${ast.error.message}\n`); return 2; } }
    catch (e) {
      if (e instanceof ExitEx) return e.code;
      if (e instanceof BashError) { this.io.write(`${this.name}: ${e.message}\n`); return 1; }
      if (e instanceof BreakEx || e instanceof ContinueEx || e instanceof ReturnEx) return this.status;
      throw e;
    }
    return this.status;
  }
  async tick() {
    if (this.stopped) throw new ExitEx(130);
    if (++this.steps > 3000000) throw new BashError("stopped: too many steps (possible infinite loop)");
    if (this.steps % 400 === 0) await new Promise((r) => setTimeout(r, 0));
  }
  async execList(items, ctx) { for (const it of items) this.status = await this.exec(it, ctx); return this.status; }

  // ----- expansion -----
  getVar(name) {
    if (name === "?") return String(this.status);
    if (name === "#") return String(this.args.length);
    if (name === "@" || name === "*") return this.args.join(" ");
    if (name === "$") return "4242";
    if (name === "0") return this.name;
    if (/^\d+$/.test(name)) return this.args[+name - 1] ?? "";
    return this.vars.get(name) ?? "";
  }
  async partValue(p, ctx) {
    if (p.k === "lit") return p.q === "n" ? p.s : hide(p.s);
    if (p.k === "var") {
      let v = this.getVar(p.name);
      if (p.len) return String(v.length);
      if (p.mod) {
        const unset = p.colon ? v === "" : !this.vars.has(p.name) && !/^[\d?#@*$]$/.test(p.name);
        const arg = await this.expandText(p.arg ?? "", ctx);
        if (p.mod === "-") v = unset ? arg : v;
        else if (p.mod === "=") { if (unset) { this.vars.set(p.name, arg); v = arg; } }
        else v = unset ? "" : arg;
      }
      return hide(v);
    }
    if (p.k === "arith") return String(await this.arith(p.expr, ctx));
    if (p.k === "cmd") return hide(await this.capture(p.code, ctx));
    return "";
  }
  splittable(p) { return p.q === "n" && p.k !== "lit"; }
  async expandText(text, ctx) { const parts = dqParts(text); let r = ""; for (const p of parts) r += unph(await this.partValue(p, ctx)); return r; }
  async arith(expr, ctx) {
    const txt = await this.expandText(expr, ctx);
    return arithEval(txt, { get: (n) => this.vars.get(n), set: (n, v) => this.vars.set(n, v) });
  }
  async capture(code, ctx) {
    let ast;
    try { ast = new BashParser(bashLex(code)).parseProgram(); } catch (e) { if (e instanceof BashError) throw e; throw e; }
    let buf = ""; const c2 = { out: (s) => (buf += s), err: ctx.err, stdin: ctx.stdin };
    const saved = this.status;
    await this.execList(ast, c2);
    this.lastCmdStatus = this.status; this.status = saved;
    return buf.replace(/\n+$/, "");
  }
  async expandWord(parts, ctx) {
    const fields = []; let cur = null;
    const push = () => { if (cur !== null) { fields.push(cur); cur = null; } };
    for (const p of parts) {
      const val = await this.partValue(p, ctx);
      if (this.splittable(p)) {
        if (val === "") continue;
        const pieces = val.split(/[ \t\n]+/);
        for (let k = 0; k < pieces.length; k++) { if (k > 0) push(); if (pieces[k] !== "") cur = (cur ?? "") + pieces[k]; }
      } else cur = (cur ?? "") + val;
    }
    push();
    const out = [];
    for (const f of fields) {
      for (const b of braceExpand(f)) {
        if (/[*?\[]/.test(b)) {
          const re = globToRegex(b);
          const m = this.fs.list(".").filter((x) => re.test(x) && (x[0] !== "." || b[0] === "."));
          if (m.length) { out.push(...m); continue; }
        }
        out.push(unph(b));
      }
    }
    return out;
  }
  async expandJoin(parts, ctx) { let r = ""; for (const p of parts) r += unph(await this.partValue(p, ctx)); return r; }

  // ----- execution -----
  async exec(node, ctx) {
    await this.tick();
    switch (node.type) {
      case "simple": return this.execSimple(node, ctx);
      case "pipe": return this.execPipe(node, ctx);
      case "and": { const l = await this.exec(node.l, ctx); this.status = l; return l === 0 ? await this.exec(node.r, ctx) : l; }
      case "or": { const l = await this.exec(node.l, ctx); this.status = l; return l !== 0 ? await this.exec(node.r, ctx) : l; }
      case "if": return this.withRedirs(node, ctx, (c) => this.execIf(node, c));
      case "while": return this.withRedirs(node, ctx, (c) => this.execWhile(node, c));
      case "for": return this.withRedirs(node, ctx, (c) => this.execFor(node, c));
      case "cfor": return this.execCFor(node, ctx);
      case "case": return this.withRedirs(node, ctx, (c) => this.execCase(node, c));
      case "group": return this.withRedirs(node, ctx, (c) => this.execList(node.body, c));
      case "arith": return this.safe(node, async () => ((await this.arith(node.expr, ctx)) !== 0 ? 0 : 1));
      case "dbl": return this.safe(node, () => this.execDbl(node, ctx));
      case "fn": this.fns.set(node.name, node.body); return 0;
    }
    return 0;
  }
  async safe(node, fn) {
    try { return await fn(); }
    catch (e) { if (e instanceof BashError) { this.io.write(`${this.name}: line ${node.line ?? "?"}: ${e.message}\n`); return 1; } throw e; }
  }
  async withRedirs(node, ctx, fn) {
    if (!node.redirs || !node.redirs.length) return fn(ctx);
    const c2 = { ...ctx }; let outFile = null, buf = "";
    for (const r of node.redirs) {
      const tg = await this.expandJoin(r.target, ctx);
      if (r.op === "<") { const t = this.fs.read(tg); if (t === null) { ctx.err(`${this.name}: ${tg}: No such file or directory\n`); return 1; } c2.stdin = { buf: t, pos: 0 }; }
      else if (r.op === "<<<") c2.stdin = { buf: tg + "\n", pos: 0 };
      else if (r.op === ">" || r.op === ">>") { outFile = { path: tg, append: r.op === ">>" }; c2.out = (s) => (buf += s); }
    }
    const st = await fn(c2);
    if (outFile && !this.fs.write(outFile.path, buf, outFile.append)) { ctx.err(`${this.name}: ${outFile.path}: No such file or directory\n`); return 1; }
    return st;
  }
  async execPipe(node, ctx) {
    let stdin = ctx.stdin, st = 0;
    for (let i = 0; i < node.cmds.length; i++) {
      const last = i === node.cmds.length - 1;
      let buf = "";
      const c2 = { out: last ? ctx.out : (s) => (buf += s), err: ctx.err, stdin };
      st = await this.exec(node.cmds[i], c2);
      stdin = { buf, pos: 0 };
    }
    return node.neg ? (st === 0 ? 1 : 0) : st;
  }
  async execIf(node, ctx) {
    for (const cl of node.clauses) {
      const st = await this.execList(cl.cond, ctx);
      if (st === 0) return await this.execList(cl.body, ctx);
    }
    if (node.els) return await this.execList(node.els, ctx);
    return 0;
  }
  async loopBody(body, ctx) {
    try { await this.execList(body, ctx); }
    catch (e) {
      if (e instanceof BreakEx) { if (e.n > 1) throw new BreakEx(e.n - 1); return "break"; }
      if (e instanceof ContinueEx) { if (e.n > 1) throw new ContinueEx(e.n - 1); return "continue"; }
      throw e;
    }
    return null;
  }
  async execWhile(node, ctx) {
    let st = 0;
    for (;;) {
      await this.tick();
      const c = await this.execList(node.cond, ctx);
      if (node.until ? c === 0 : c !== 0) break;
      const r = await this.loopBody(node.body, ctx);
      if (r === "break") break;
      st = this.status;
    }
    return st;
  }
  async execFor(node, ctx) {
    let items = [];
    if (node.words === null) items = this.args.slice();
    else for (const w of node.words) items.push(...(await this.expandWord(w, ctx)));
    let st = 0;
    for (const it of items) {
      await this.tick();
      this.vars.set(node.name, it);
      const r = await this.loopBody(node.body, ctx);
      if (r === "break") break;
      st = this.status;
    }
    return st;
  }
  async execCFor(node, ctx) {
    return this.safe(node, async () => {
      if (node.init.trim()) await this.arith(node.init, ctx);
      for (;;) {
        await this.tick();
        if (node.cond.trim() && (await this.arith(node.cond, ctx)) === 0) break;
        const r = await this.loopBody(node.body, ctx);
        if (r === "break") break;
        if (node.step.trim()) await this.arith(node.step, ctx);
      }
      return 0;
    });
  }
  async execCase(node, ctx) {
    const subj = await this.expandJoin(node.subject, ctx);
    for (const cl of node.clauses) {
      for (const p of cl.pats) {
        const pat = await this.expandJoin(p, ctx);
        if (globToRegex(hide(pat).replace(//g, "*")).test(subj) || pat === subj) return await this.execList(cl.body, ctx);
      }
    }
    return 0;
  }

  // ----- [[ ]] -----
  async execDbl(node, ctx) {
    const w = []; for (const p of node.words) w.push(await this.expandJoin(p, ctx));
    let i = 0;
    const num = (s) => { const v = arithEval(String(s), { get: (n) => this.vars.get(n), set: () => {} }); return v; };
    const unary = ["-z", "-n", "-f", "-d", "-e", "-r", "-w", "-x", "-s", "-L"];
    const binary = ["==", "=", "!=", "=~", "<", ">", "-eq", "-ne", "-lt", "-le", "-gt", "-ge"];
    const orE = () => { let l = andE(); while (w[i] === "||") { i++; const r = andE(); l = l || r; } return l; };
    const andE = () => { let l = notE(); while (w[i] === "&&") { i++; const r = notE(); l = l && r; } return l; };
    const notE = () => { if (w[i] === "!") { i++; return !notE(); } return prim(); };
    const prim = () => {
      if (w[i] === "(") { i++; const v = orE(); if (w[i] === ")") i++; return v; }
      if (unary.includes(w[i]) && i + 1 < w.length && !binary.includes(w[i + 1])) { const op = w[i], a = w[i + 1]; i += 2; return this.unaryTest(op, a); }
      if (i + 2 < w.length + 0 && binary.includes(w[i + 1])) {
        const a = w[i], op = w[i + 1], b = w[i + 2]; i += 3;
        switch (op) {
          case "==": case "=": return globToRegex(b.replace(/[*?]/g, (c) => ph(c) && c)).test(a) || a === b;
          case "!=": return !(globToRegex(b).test(a) || a === b);
          case "=~": try { return new RegExp(b).test(a); } catch (e) { return false; }
          case "<": return a < b; case ">": return a > b;
          case "-eq": return num(a) === num(b); case "-ne": return num(a) !== num(b);
          case "-lt": return num(a) < num(b); case "-le": return num(a) <= num(b);
          case "-gt": return num(a) > num(b); default: return num(a) >= num(b);
        }
      }
      const v = w[i++] ?? ""; return v !== "";
    };
    return orE() ? 0 : 1;
  }
  unaryTest(op, a) {
    switch (op) {
      case "-z": return a === ""; case "-n": return a !== "";
      case "-f": return this.fs.isFile(a); case "-d": return this.fs.isDir(a);
      case "-e": case "-r": case "-w": case "-x": return this.fs.exists(a);
      case "-s": { const t = this.fs.read(a); return !!t && t.length > 0; }
      default: return false;
    }
  }
  testBuiltin(args, ctx, node) {
    const a = args.slice(); let i = 0;
    const warn = (msg) => { ctx.err(`${this.name}: line ${node.line}: [: ${msg}\n`); };
    const intOf = (s) => { if (!/^\s*[-+]?\d+\s*$/.test(s)) { throw new BashError(`[: ${s}: integer expression expected`); } return parseInt(s, 10); };
    const unary = ["-z", "-n", "-f", "-d", "-e", "-r", "-w", "-x", "-s", "-L"];
    const binary = ["=", "==", "!=", "-eq", "-ne", "-lt", "-le", "-gt", "-ge", "<", ">"];
    const orE = () => { let l = andE(); while (a[i] === "-o") { i++; const r = andE(); l = l || r; } return l; };
    const andE = () => { let l = prim(); while (a[i] === "-a") { i++; const r = prim(); l = l && r; } return l; };
    const prim = () => {
      if (a[i] === "(") { i++; const v = orE(); if (a[i] === ")") i++; return v; }
      if (a[i] === "!") { i++; return !prim(); }
      if (i + 2 < a.length + 0 && binary.includes(a[i + 1]) && a[i + 1] !== undefined) {
        const x = a[i], op = a[i + 1], y = a[i + 2]; i += 3;
        switch (op) {
          case "=": case "==": return x === y; case "!=": return x !== y; case "<": return x < y; case ">": return x > y;
          case "-eq": return intOf(x) === intOf(y); case "-ne": return intOf(x) !== intOf(y);
          case "-lt": return intOf(x) < intOf(y); case "-le": return intOf(x) <= intOf(y);
          case "-gt": return intOf(x) > intOf(y); default: return intOf(x) >= intOf(y);
        }
      }
      if (unary.includes(a[i]) && i + 1 < a.length) { const op = a[i], x = a[i + 1]; i += 2; return this.unaryTest(op, x); }
      if (i + 1 < a.length && !["-a", "-o", ")"].includes(a[i + 1])) {
        if (binary.includes(a[i])) throw new BashError(`[: ${a[i]}: unary operator expected`);
        throw new BashError(`[: ${a[i + 1]}: binary operator expected`);
      }
      return (a[i++] ?? "") !== "";
    };
    if (!a.length) return 1;
    const v = orE();
    if (i < a.length) throw new BashError(`[: too many arguments`);
    return v ? 0 : 1;
  }

  // ----- simple commands -----
  async execSimple(node, ctx) {
    try {
      const words = [];
      for (const w of node.words) words.push(...(await this.expandWord(w, ctx)));
      for (const a of node.assigns) this.vars.set(a.name, await this.expandJoin(a.value, ctx));
      if (!words.length) return this.lastCmdStatus && node.assigns.some((a) => a.value.some((p) => p.k === "cmd")) ? this.lastCmdStatus : 0;
      let out = ctx.out, err = ctx.err, stdin = ctx.stdin, buf = "", outFile = null;
      for (const r of node.redirs) {
        const tg = await this.expandJoin(r.target, ctx);
        if (r.op === ">" || r.op === ">>") { outFile = { path: tg, append: r.op === ">>" }; out = (s) => (buf += s); }
        else if (r.op === "<") { const t = this.fs.read(tg); if (t === null) { ctx.err(`${this.name}: line ${node.line}: ${tg}: No such file or directory\n`); return 1; } stdin = { buf: t, pos: 0 }; }
        else if (r.op === "<<<") stdin = { buf: tg + "\n", pos: 0 };
        else if (r.op === "2>") { if (tg === "/dev/null") err = () => {}; else err = (s) => this.fs.write(tg, s, true); }
      }
      const c2 = { out, err, stdin };
      let st;
      const name = words[0], args = words.slice(1);
      if (this.fns.has(name)) st = await this.callFn(name, args, c2);
      else if (this.builtin[name]) st = await this.builtin[name].call(this, args, c2, node);
      else { c2.err(`${this.name}: line ${node.line}: ${name}: command not found\n`); st = 127; }
      if (outFile && !this.fs.write(outFile.path, buf, outFile.append)) { ctx.err(`${this.name}: line ${node.line}: ${outFile.path}: No such file or directory\n`); st = 1; }
      return st;
    } catch (e) {
      if (e instanceof BashError) { this.io.write(`${this.name}: line ${node.line}: ${e.message}\n`); return 1; }
      throw e;
    }
  }
  async callFn(name, args, ctx) {
    if (++this.depth > 200) { this.depth = 0; throw new BashError("maximum function nesting level exceeded"); }
    const saved = this.args; this.args = args;
    try { await this.exec(this.fns.get(name), ctx); }
    catch (e) { if (!(e instanceof ReturnEx)) throw e; this.status = e.code; }
    finally { this.args = saved; this.depth--; }
    return this.status;
  }
  readStdinLine(stdin) {
    if (stdin.pos >= stdin.buf.length) return null;
    let j = stdin.buf.indexOf("\n", stdin.pos);
    let line;
    if (j < 0) { line = stdin.buf.slice(stdin.pos); stdin.pos = stdin.buf.length; } else { line = stdin.buf.slice(stdin.pos, j); stdin.pos = j + 1; }
    return line;
  }
}

BashRunner.prototype.builtin = {
  echo(args, c) {
    let nl = true, esc = false, i = 0;
    for (; i < args.length; i++) {
      if (/^-[neE]+$/.test(args[i])) { if (args[i].includes("n")) nl = false; if (args[i].includes("e")) esc = true; if (args[i].includes("E")) esc = false; } else break;
    }
    let s = args.slice(i).join(" ");
    if (esc) {
      let stop = false;
      s = s.replace(/\\(n|t|\\|a|b|r|e|c|v|f)/g, (m, k) => { if (stop) return ""; if (k === "c") { stop = true; nl = false; return ""; } return { n: "\n", t: "\t", "\\": "\\", a: "\x07", b: "\b", r: "\r", e: "\x1b", v: "\v", f: "\f" }[k]; });
    }
    c.out(s + (nl ? "\n" : "")); return 0;
  },
  printf(args, c, node) {
    if (!args.length) { c.err(`${this.name}: line ${node.line}: printf: usage: printf [-v var] format [arguments]\n`); return 2; }
    const fmt = unescapeFmt(args[0]), rest = args.slice(1); let st = 0, text = "", idx = 0;
    const warn = (a) => { c.err(`${this.name}: line ${node.line}: printf: ${a}: invalid number\n`); st = 1; };
    do { const r = sprintfJs(fmt, rest.slice(idx), warn); text += r.text; idx += r.used; if (!r.used) break; } while (idx < rest.length);
    c.out(text); return st;
  },
  async read(args, c) {
    let prompt = "", names = [];
    for (let i = 0; i < args.length; i++) {
      const a = args[i];
      if (a === "-p") prompt = args[++i] ?? "";
      else if (a === "-n" || a === "-t" || a === "-d") i++;
      else if (/^-[rsa]+$/.test(a)) continue;
      else names.push(a);
    }
    let line;
    if (c.stdin) { if (prompt) { /* prompt only shown for terminal input */ } line = this.readStdinLine(c.stdin); }
    else line = await this.io.readLine(prompt);
    if (line === null || line === undefined) { for (const n of names.length ? names : ["REPLY"]) this.vars.set(n, ""); return 1; }
    if (!names.length) { this.vars.set("REPLY", line); return 0; }
    const trimmed = line.replace(/^[ \t]+/, "");
    for (let k = 0; k < names.length; k++) {
      if (k === names.length - 1) { this.vars.set(names[k], k === 0 ? line.trim() : trimmed.replace(/[ \t]+$/, "")); break; }
      const m = /^(\S*)[ \t]*([\s\S]*)$/.exec(k === 0 ? trimmed : this.rest);
      this.vars.set(names[k], m[1]); this.rest = m[2];
      if (k + 1 === names.length - 1) { this.vars.set(names[k + 1], m[2].replace(/[ \t]+$/, "")); break; }
    }
    return 0;
  },
  exit(args) { throw new ExitEx(args.length ? parseInt(args[0], 10) & 255 || 0 : this.status); },
  return(args) { throw new ReturnEx(args.length ? parseInt(args[0], 10) & 255 || 0 : this.status); },
  break(args) { throw new BreakEx(Math.max(1, parseInt(args[0], 10) || 1)); },
  continue(args) { throw new ContinueEx(Math.max(1, parseInt(args[0], 10) || 1)); },
  true() { return 0; }, false() { return 1; }, ":"() { return 0; },
  test(args, c, node) { return this.testBuiltin(args, c, node); },
  "["(args, c, node) {
    if (args[args.length - 1] !== "]") { c.err(`${this.name}: line ${node.line}: [: missing \`]'\n`); return 2; }
    return this.testBuiltin(args.slice(0, -1), c, node);
  },
  async let(args, c) { let v = 0; for (const a of args) v = await this.arith(a, c); return v !== 0 ? 0 : 1; },
  shift(args) { const k = parseInt(args[0], 10) || 1; this.args = this.args.slice(k); return 0; },
  sleep() { return 0; },
  clear() { if (this.io.clear) this.io.clear(); return 0; },
  unset(args) { for (const a of args) this.vars.delete(a); return 0; },
  export(args) { for (const a of args) { const m = /^(\w+)=([\s\S]*)$/.exec(a); if (m) this.vars.set(m[1], m[2]); } return 0; },
  local(args) { return this.builtin.export.call(this, args); },
  declare(args) { return this.builtin.export.call(this, args.filter((a) => !a.startsWith("-"))); },
  typeset(args) { return this.builtin.export.call(this, args.filter((a) => !a.startsWith("-"))); },
  set() { return 0; },
  pwd(args, c) { c.out(this.fs.cwd() + "\n"); return 0; },
  cat(args, c) {
    if (!args.length) { if (c.stdin) c.out(c.stdin.buf.slice(c.stdin.pos)); return 0; }
    let st = 0;
    for (const a of args) { const t = this.fs.read(a); if (t === null) { c.err(`cat: ${a}: No such file or directory\n`); st = 1; } else c.out(t); }
    return st;
  },
  ls(args, c) { const l = this.fs.list("."); if (l.length) c.out(l.join("\n") + "\n"); return 0; },
  seq(args, c) {
    const n = args.map(Number); let a = 1, s = 1, b;
    if (n.length === 1) b = n[0]; else if (n.length === 2) { a = n[0]; b = n[1]; } else if (n.length === 3) { a = n[0]; s = n[1]; b = n[2]; } else return 1;
    if (n.some(isNaN) || s === 0) { c.err("seq: invalid argument\n"); return 1; }
    const out = []; for (let k = a; s > 0 ? k <= b : k >= b; k += s) { out.push(k); if (out.length > 100000) break; }
    if (out.length) c.out(out.join("\n") + "\n"); return 0;
  },
  expr(args, c) {
    let i = 0; const a = args;
    const fail = (m) => { throw new BashError(`expr: ${m}`); };
    const isNum = (s) => /^-?\d+$/.test(String(s));
    const cmp = () => {
      const l = add(); const o = a[i];
      if (["=", "!=", "<", ">", "<=", ">=", "=="].includes(o)) {
        i++; const r = add(); const both = isNum(l) && isNum(r); const x = both ? +l : String(l), y = both ? +r : String(r);
        return ((o === "=" || o === "==") ? x === y : o === "!=" ? x !== y : o === "<" ? x < y : o === ">" ? x > y : o === "<=" ? x <= y : x >= y) ? 1 : 0;
      }
      return l;
    };
    const add = () => { let l = mul(); while (a[i] === "+" || a[i] === "-") { const o = a[i++]; const r = mul(); if (!isNum(l) || !isNum(r)) fail("non-integer argument"); l = o === "+" ? +l + +r : +l - +r; } return l; };
    const mul = () => { let l = prim(); while (a[i] === "*" || a[i] === "/" || a[i] === "%") { const o = a[i++]; const r = prim(); if (!isNum(l) || !isNum(r)) fail("non-integer argument"); if (o !== "*" && +r === 0) fail("division by zero"); l = o === "*" ? +l * +r : o === "/" ? Math.trunc(+l / +r) : +l % +r; } return l; };
    const prim = () => { const t = a[i++]; if (t === undefined) fail("syntax error: missing argument"); if (t === "(") { const v = cmp(); if (a[i++] !== ")") fail("syntax error: expecting ')'"); return v; } return t; };
    if (!a.length) fail("missing operand");
    const v = cmp(); if (i < a.length) fail("syntax error: unexpected argument '" + a[i] + "'");
    c.out(String(v) + "\n"); return String(v) === "0" || String(v) === "" ? 1 : 0;
  },
  bc(args, c) {
    const lib = args.includes("-l"); let input = "";
    if (c.stdin) input = c.stdin.buf.slice(c.stdin.pos);
    const r = bcRun(input, lib);
    if (r.out) c.out(r.out); if (r.err) c.err(r.err);
    return r.err ? 1 : 0;
  },
  awk(args, c) {
    const assigns = {}; let prog = null;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === "-v") { const m = /^(\w+)=([\s\S]*)$/.exec(args[++i] || ""); if (m) assigns[m[1]] = m[2]; }
      else if (args[i].startsWith("-")) continue;
      else { prog = args[i]; break; }
    }
    if (prog === null) { c.err("awk: no program given\n"); return 2; }
    try { c.out(awkRun(prog, assigns)); return 0; } catch (e) { c.err(e.message + "\n"); return 2; }
  }
};
BashRunner.prototype.builtin.type = function (args, c) { for (const a of args) c.out(`${a} is a shell builtin\n`); return 0; };
(() => {
  "use strict";
  const KEY = "exam_state_v3";
  const VER = 3;
  const PAGES = ["login", "menu", "linux", "shell", "knowledge"];
  let state = null, unsynced = false, saving = false, saveTimer = null;
  let submitting = false, timeUpFired = false, sessionStarted = false;
  let lxCur = 0, shCur = 0, lxToken = 0, shRunner = null, shPending = null;

  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };

  // ---------- helpers ----------
  async function api(payload) {
    let res;
    try { res = await fetch(CONFIG.SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) }); }
    catch (e) { throw new Error("Cannot reach the server. Check your internet. (If it keeps happening, the teacher should check the Web App URL and that access is set to Anyone.)"); }
    const text = await res.text();
    try { return JSON.parse(text); }
    catch (e) { throw new Error("The server did not return data (HTTP " + res.status + "). Teacher: redeploy the Web App with access set to Anyone, and use the /exec URL."); }
  }
  function load() { try { state = JSON.parse(localStorage.getItem(KEY)); } catch (e) { state = null; } }
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const S = () => CONFIG.SETS[state.set];
  function remainingMs() { return state.startTime + CONFIG.DURATION_MIN * 60000 - (Date.now() + state.offset); }
  function locked() { return state ? remainingMs() <= 0 : false; }
  function fmt(ms) {
    const t = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(t / 3600), m = Math.floor((t % 3600) / 60), s = t % 60;
    const p = (n) => String(n).padStart(2, "0");
    return (h ? p(h) + ":" : "") + p(m) + ":" + p(s);
  }
  function payloadState() {
    return { v: VER, linux: state.linux, shell: state.shell, viva: state.viva, submittedAt: state.submittedAt, edited: state.edited };
  }
  function setStatus(t) { $("#saveStatus").textContent = t; }

  // ---------- tree diagram ----------
  function treeSvg(root) {
    const SLOT = 104, GAPY = 60, H = 30;
    let leaf = 0, maxD = 0; const nodes = [], edges = [];
    (function walk(n, d) {
      maxD = Math.max(maxD, d);
      const kids = n.c || [];
      if (!kids.length) n.x = leaf++ * SLOT + SLOT / 2;
      else { kids.forEach((k) => walk(k, d + 1)); n.x = (kids[0].x + kids[kids.length - 1].x) / 2; }
      n.y = d * GAPY + 6; nodes.push(n);
      kids.forEach((k) => edges.push([n, k]));
    })(root, 0);
    const W = leaf * SLOT, Ht = maxD * GAPY + H + 12;
    const nw = (n) => Math.max(44, n.n.length * 8 + 18);
    let out = '<svg class="tree" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + Ht + '" style="width:100%;max-width:' + W + 'px">';
    edges.forEach(([p, k]) => { out += '<path class="tedge" d="M' + p.x + " " + (p.y + H) + "V" + (p.y + H + k.y) / 2 + "H" + k.x + "V" + k.y + '"/>'; });
    nodes.forEach((n) => {
      const w = nw(n);
      out += '<g class="tnode' + (n.file ? " tfile" : "") + (n === root ? " troot" : "") + '"><rect x="' + (n.x - w / 2) + '" y="' + n.y + '" width="' + w + '" height="' + H + '" rx="7"/><text x="' + n.x + '" y="' + (n.y + H / 2 + 4.5) + '" text-anchor="middle">' + escHtml(n.n) + "</text></g>";
    });
    return out + "</svg>";
  }
  function treeDirs(tree) {
    const out = [];
    (function w(n, p) { for (const k of n.c || []) { if (k.file) continue; const q = p ? p + "/" + k.n : k.n; out.push(q); w(k, q); } })(tree, "");
    return out;
  }
  // One shared file system for the whole Linux section. At the start of question i the terminal
  // opens in that question's folder and anything the question needs that is missing is re-created
  // (so a deleted/skipped step in an earlier question can never block a later one).
  function buildSpec(setKey, i) {
    const set = CONFIG.SETS[setKey], q = set.linux[i];
    const gone = [];
    for (let k = 0; k < i; k++) (set.linux[k].gone || []).forEach((g) => gone.push(g));
    const ok = (p) => !gone.some((g) => p === g || p.startsWith(g + "/"));
    let dirs = q.empty ? set.tree.c.map((x) => x.n) : treeDirs(set.tree);
    dirs = dirs.concat(q.dirs || []).filter(ok);
    const files = {};
    for (const [p, c] of Object.entries(q.files || {})) if (ok(p)) files[p] = c;
    return { dirs, files, cwd: q.cwd };
  }

  // ---------- login ----------
  async function login(name, id, col, pass) {
    if (!Number.isInteger(col) || col < 1) throw new Error("Column no must be a positive whole number.");
    if (CONFIG.SCRIPT_URL.indexOf("PASTE") === 0) throw new Error("The website is not connected to Google Sheet yet.");
    const r = await api({ action: "login", id, name, col, passcode: pass });
    if (!r.ok) throw new Error(r.error || "Login failed.");
    let s = r.state;
    const setObj = CONFIG.SETS[r.set];
    const fresh = !s || s.v !== VER || !Array.isArray(s.linux);
    if (fresh) {
      s = {
        linux: setObj.linux.map(() => ({ log: [], text: "" })),
        shell: setObj.shell.map(() => ({ code: "" })),
        viva: { questions: shuffle(setObj.viva || CONFIG.VIVA_POOL).slice(0, CONFIG.VIVA_COUNT), answers: [] },
        submittedAt: null, edited: false, v: VER
      };
    }
    while (s.linux.length < setObj.linux.length) s.linux.push({ log: [], text: "" });
    while (s.shell.length < setObj.shell.length) s.shell.push({ code: "" });
    state = Object.assign(s, { id, name: r.name || name, col: r.col, set: r.set, passcode: pass, startTime: r.startTime, offset: r.serverNow - Date.now() });
    timeUpFired = false; unsynced = false; lxCur = 0; shCur = 0;
    persist();
    if (fresh) { try { await api({ action: "save", id, passcode: pass, state: payloadState() }); } catch (e) {} }
  }

  // ---------- saving ----------
  function change() {
    state.edited = true; persist(); unsynced = true; setStatus("Saving...");
    clearTimeout(saveTimer); saveTimer = setTimeout(sync, 1200);
  }
  async function sync() {
    if (!unsynced || saving || !state) return;
    saving = true; unsynced = false;
    try {
      const r = await api({ action: "save", id: state.id, passcode: state.passcode, state: payloadState() });
      if (!r.ok) throw new Error(r.error);
      setStatus("Saved ✓");
    } catch (e) { unsynced = true; setStatus("Not saved - retrying..."); }
    saving = false;
  }

  // ---------- submit ----------
  function logText(log) {
    return log.map((e) => {
      const o = e.o === undefined || e.o === null ? "" : String(e.o).replace(/\s+$/, "");
      let t = e.c + "\nOutput: " + (o.trim() === "" ? "(no output)" : o);
      if (e.nano && e.nano.saved) t += "\n    [nano saved this content]\n" + e.nano.content.replace(/\n$/, "").replace(/^/gm, "    | ") + "\n    [end of nano content]";
      return t;
    }).join("\n");
  }
  function buildFields() {
    const f = [], set = S();
    state.linux.forEach((x, i) => {
      f.push(["Linux Q" + (i + 1) + " Commands", logText(x.log)]);
      if (set.linux[i].explain) f.push(["Linux Q" + (i + 1) + " Explanation", x.text || ""]);
    });
    state.shell.forEach((x, i) => f.push(["Shell Script Q" + set.shell[i].n, x.code || ""]));
    state.viva.questions.forEach((q, i) => {
      f.push(["Knowledge Q" + (i + 1) + " Question", q]);
      f.push(["Knowledge Q" + (i + 1) + " Answer", state.viva.answers[i] || ""]);
    });
    return f;
  }
  async function submit() {
    if (submitting) return;
    submitting = true; clearTimeout(saveTimer);
    try {
      const r = await api({ action: "submit", id: state.id, passcode: state.passcode, state: payloadState(), fields: buildFields() });
      if (!r.ok) throw new Error(r.error || "Submit failed");
      state.submittedAt = r.submittedAt; state.edited = false; unsynced = false; persist();
      setStatus("Submitted ✓");
    } finally { submitting = false; }
  }

  // ---------- timer ----------
  function tick() {
    if (!state) return;
    const t = $("#timer"), ms = remainingMs();
    t.textContent = ms > 0 ? "⏱ " + fmt(ms) : "Time is over";
    t.classList.toggle("warn", ms > 0 && ms < 5 * 60000);
    if (ms <= 0 && !timeUpFired) {
      timeUpFired = true;
      const needs = !state.submittedAt || state.edited;
      if (needs) submit().then(() => { alert("Time is over. Your exam has been submitted."); route(); }, () => { timeUpFired = false; });
      else route();
    }
  }

  // ---------- routing ----------
  function stopShell() {
    if (shRunner) shRunner.stop();
    if (shPending) { const r = shPending; shPending = null; r(null); }
  }
  function route() {
    let p = (location.hash || "").slice(1);
    if (!PAGES.includes(p)) p = "menu";
    if (!state) p = "login";
    else if (p === "login") p = "menu";
    if (location.hash !== "#" + p) { location.replace("#" + p); return; }
    stopShell();
    lxToken++;
    PAGES.forEach((n) => { $("#page-" + n).hidden = n !== p; });
    if (!state) { document.body.className = "neutral"; $("#topbar").hidden = true; }
    else {
      document.body.className = state.set;
      $("#topbar").hidden = false;
      $("#who-name").textContent = state.name;
      $("#who-id").textContent = state.id;
      $("#who-set").textContent = "Set " + state.set.toUpperCase();
      if (!sessionStarted) {
        sessionStarted = true;
        setInterval(tick, 1000); setInterval(sync, 10000);
        window.addEventListener("beforeunload", () => { if (unsynced) sync(); });
      }
      tick();
    }
    if (p === "menu") renderMenu();
    if (p === "linux") renderLinux();
    if (p === "shell") renderShell();
    if (p === "knowledge") renderViva();
    window.scrollTo(0, 0);
  }

  // ---------- menu ----------
  function renderMenu() {
    const lx = state.linux.filter((x) => x.log.length).length, sh = state.shell.filter((x) => x.code.trim()).length;
    $("#linuxInfo").textContent = lx + " of " + state.linux.length + " questions attempted";
    $("#shellInfo").textContent = sh + " of " + state.shell.length + " scripts written";
    $("#knowledgeInfo").textContent = state.viva.answers.length + " of " + state.viva.questions.length + " questions answered";
    const msg = $("#msg"); msg.className = ""; msg.textContent = "";
    $("#submitBtn").disabled = locked() || !!(state.submittedAt && !state.edited);
    if (locked()) { msg.className = "ok"; msg.textContent = "Time is over. Your answers have been submitted."; $("#submitBtn").disabled = true; }
    else if (state.submittedAt) {
      msg.className = "ok";
      msg.textContent = "Submitted at " + new Date(state.submittedAt).toLocaleTimeString() + (state.edited ? " (you changed answers since - submit again to update)" : ".");
    }
  }

  // ---------- chips (question numbers) ----------
  function renderChips(host, labels, cur, done, onPick) {
    host.innerHTML = "";
    labels.forEach((lab, i) => {
      const b = el("button", "chip" + (i === cur ? " active" : "") + (done(i) ? " done" : ""), String(lab));
      b.type = "button"; b.addEventListener("click", () => onPick(i)); host.append(b);
    });
  }

  // ============================================================
  //  LINUX SECTION (practice terminals)
  // ============================================================
  function renderLinux() {
    const set = S(), box = $("#treeBox");
    box.innerHTML = "";
    box.append(el("div", "ttitle", "Directory Tree for " + set.label));
    const g = el("div", "tsvg"); g.innerHTML = treeSvg(set.tree); box.append(g);
    box.append(el("div", "tnote", "All questions share one practice file system, so folders you create in an earlier question stay for the later ones. The terminal opens in the folder named in each question."));
    showLinuxQ(lxCur);
  }
  function showLinuxQ(i) {
    lxCur = i; const myToken = ++lxToken;
    const set = S(), q = set.linux[i], st = state.linux[i];
    renderChips($("#lxChips"), set.linux.map((_, k) => k + 1), i, (k) => state.linux[k].log.length > 0, showLinuxQ);
    const host = $("#lxQ"); host.innerHTML = "";
    host.append(el("div", "qtitle", "Question " + (i + 1)));
    host.append(el("p", "qtext", q.q));
    if (q.explain) {
      host.append(el("label", "", "Your explanation:"));
      const ta = el("textarea"); ta.placeholder = "Type your explanation here..."; ta.value = st.text || ""; ta.readOnly = locked();
      ta.addEventListener("input", () => { st.text = ta.value; change(); });
      host.append(ta);
    }
    host.append(el("label", "", "Terminal (opens in " + q.cwd + "):"));
    const th = el("div", "termhost"); host.append(th);
    mountTerminal(th, i, myToken);
    $("#lxPrev").disabled = i === 0; $("#lxNext").disabled = i === set.linux.length - 1;
  }

  function nanoEditor(file, content, exists) {
    return new Promise((resolve) => {
      const m = $("#nanoModal"), ta = $("#nanoText"), msg = $("#nanoMsg"), ask = $("#nanoAsk");
      let dirty = false, saved = false, savedContent = null;
      $("#nanoTitle").textContent = "GNU nano 6.2    " + file + (exists ? "" : "    (New File)");
      ta.value = content; ta.readOnly = false; msg.textContent = ""; ask.hidden = true; m.hidden = false; ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
      const cleanup = () => { m.hidden = true; ta.removeEventListener("keydown", onKey); $("#nanoSave").onclick = $("#nanoExit").onclick = $("#nanoYes").onclick = $("#nanoNo").onclick = $("#nanoCancel").onclick = null; ta.oninput = null; };
      const save = () => {
        let c = ta.value; if (c && !c.endsWith("\n")) c += "\n";
        savedContent = c; saved = true; dirty = false;
        msg.textContent = "[ Wrote " + (c ? c.split("\n").length - 1 : 0) + " lines ]";
      };
      const finish = () => { cleanup(); resolve({ saved, content: savedContent }); };
      const exit = () => { if (dirty) { ask.hidden = false; } else finish(); };
      function onKey(ev) {
        if (ev.ctrlKey || ev.metaKey) {
          const k = ev.key.toLowerCase();
          if (k === "o") { ev.preventDefault(); save(); }
          else if (k === "x") { ev.preventDefault(); exit(); }
        }
      }
      ta.addEventListener("keydown", onKey);
      ta.oninput = () => { dirty = true; msg.textContent = ""; };
      $("#nanoSave").onclick = () => { save(); ta.focus(); };
      $("#nanoExit").onclick = exit;
      $("#nanoYes").onclick = () => { save(); finish(); };
      $("#nanoNo").onclick = finish;
      $("#nanoCancel").onclick = () => { ask.hidden = true; ta.focus(); };
    });
  }

  async function mountTerminal(host, qi, token) {
    const set = S(), q = set.linux[qi], st = state.linux[qi];
    const term = new Term(buildSpec(state.set, 0));
    host.innerHTML = '<div class="term"><div class="tout"></div><div class="tline"><span class="tprompt"></span><input class="tin" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="terminal input"></div></div>';
    const box = $(".term", host), out = $(".tout", box), input = $(".tin", box), pr = $(".tline .tprompt", box);
    const scroll = () => { box.scrollTop = box.scrollHeight; };
    const addLine = (p, cmd) => { const d = el("div", "tcmd"); d.append(el("span", "tprompt", p), document.createTextNode(cmd)); out.append(d); };
    const addOut = (items) => {
      for (const it of items) {
        const d = el("div", "tres" + (it.err ? " terr" : ""));
        let s = it.h !== undefined && it.h !== null ? it.h : it.s;
        const isHtml = it.h !== undefined && it.h !== null;
        s = s.replace(/\n$/, "");
        if (s === "") s = " ";
        if (isHtml) d.innerHTML = s; else d.textContent = s;
        out.append(d);
      }
    };
    // rebuild the shared file system: replay (silently) what was typed in the earlier questions
    for (let k = 0; k < qi; k++) {
      if (k > 0) term.seed(buildSpec(state.set, k));
      for (const e of state.linux[k].log) {
        if (token !== lxToken) return;
        term.hooks.nano = async () => e.nano || { saved: false };
        try { await term.exec(e.c); } catch (er) {}
      }
    }
    if (qi > 0) term.seed(buildSpec(state.set, qi));
    // replay everything typed in THIS question (rebuilds the screen)
    for (const e of st.log) {
      if (token !== lxToken) return;
      addLine(term.prompt(), e.c);
      term.hooks.nano = async () => e.nano || { saved: false };
      const r = await term.exec(e.c);
      if (r.clear) out.innerHTML = ""; else addOut(r.out);
    }
    if (token !== lxToken) return;
    term.hooks.nano = null;
    pr.textContent = term.prompt();
    let busy = false, hi = term.hist.length;
    if (locked()) { input.disabled = true; input.placeholder = "Time is over"; }
    box.addEventListener("click", () => { if (!getSelection().toString()) input.focus(); });
    input.addEventListener("keydown", async (ev) => {
      if (ev.key === "Enter") {
        ev.preventDefault();
        if (busy || locked()) return;
        const line = input.value; input.value = "";
        addLine(term.prompt(), line);
        if (!line.trim()) { scroll(); return; }
        busy = true; input.disabled = true;
        term.lastNano = null; term.hooks.nano = (f, c, ex) => nanoEditor(f, c, ex);
        let r;
        try { r = await term.exec(line); } catch (e) { r = { out: [{ s: "error: " + e.message + "\n", err: true }] }; }
        const entry = { c: line, o: r.clear ? "" : (r.out || []).map((x) => x.s || "").join("").replace(/\s+$/, "") };
        if (term.lastNano) entry.nano = term.lastNano;
        term.lastNano = null; term.hooks.nano = null;
        st.log.push(entry); change();
        if (r.clear) out.innerHTML = ""; else addOut(r.out);
        pr.textContent = term.prompt();
        hi = term.hist.length; busy = false; input.disabled = false; input.focus(); scroll();
        const chip = $("#lxChips").children[qi]; if (chip) chip.classList.add("done");
      } else if (ev.key === "ArrowUp") { ev.preventDefault(); if (hi > 0) { hi--; input.value = term.hist[hi]; } }
      else if (ev.key === "ArrowDown") { ev.preventDefault(); if (hi < term.hist.length - 1) { hi++; input.value = term.hist[hi]; } else { hi = term.hist.length; input.value = ""; } }
      else if (ev.key === "Tab") {
        ev.preventDefault();
        const c = termComplete(term, input.value);
        if (c.length === 1) input.value = c[0];
        else if (c.length > 1) {
          let pre = c[0]; for (const x of c) { while (!x.startsWith(pre)) pre = pre.slice(0, -1); }
          if (pre.length > input.value.length) input.value = pre;
          else {
            addLine(term.prompt(), input.value);
            const short = (x) => { const last = x.trimEnd().split(/\s+/).pop(); return last.endsWith("/") ? last.slice(0, -1).split("/").pop() + "/" : last.split("/").pop(); };
            addOut([{ s: c.map(short).join("  ") + "\n" }]); scroll();
          }
        }
      } else if (ev.ctrlKey && ev.key.toLowerCase() === "l") { ev.preventDefault(); out.innerHTML = ""; }
      else if (ev.ctrlKey && ev.key.toLowerCase() === "c") { ev.preventDefault(); addLine(term.prompt(), input.value + "^C"); input.value = ""; scroll(); }
    });
    scroll();
  }

  // ============================================================
  //  SHELL SCRIPTING SECTION (interactive console)
  // ============================================================
  function renderShell() { showShellQ(shCur); }
  function showShellQ(i) {
    stopShell();
    shCur = i;
    const set = S(), q = set.shell[i], st = state.shell[i];
    renderChips($("#shChips"), set.shell.map((x) => x.n), i, (k) => state.shell[k].code.trim() !== "", showShellQ);
    const host = $("#shQ"); host.innerHTML = "";
    host.append(el("div", "qtitle", "Question " + q.n));
    host.append(el("p", "qtext", q.q));
    host.append(el("label", "", "Write your script here:"));
    const ed = el("textarea", "code");
    ed.value = st.code || ""; ed.readOnly = locked(); ed.spellcheck = false; ed.placeholder = "#!/bin/bash\n# type your script here, then press Run";
    ed.rows = 12;
    ed.addEventListener("input", () => { st.code = ed.value; change(); const c = $("#shChips").children[i]; if (c) c.classList.toggle("done", ed.value.trim() !== ""); });
    ed.addEventListener("keydown", (ev) => {
      if (ev.key === "Tab" && !ev.shiftKey) {
        ev.preventDefault();
        const s = ed.selectionStart, e = ed.selectionEnd;
        ed.setRangeText("    ", s, e, "end"); ed.dispatchEvent(new Event("input"));
      }
    });
    host.append(ed);
    const bar = el("div", "runbar");
    const run = el("button", "runbtn", "▶ Run"), stop = el("button", "ghost small", "■ Stop"), clr = el("button", "ghost small", "Clear output");
    run.type = stop.type = clr.type = "button"; stop.disabled = true;
    bar.append(run, stop, clr); host.append(bar);
    host.append(el("label", "", "Console (your script runs here - type your answers when it asks):"));
    const cons = el("div", "cons"); const pre = el("pre", "cout"); cons.append(pre); host.append(cons);
    const write = (s, cls) => { if (cls) { const sp = el("span", cls, s); pre.append(sp); } else pre.append(document.createTextNode(s)); cons.scrollTop = cons.scrollHeight; };
    clr.onclick = () => { pre.textContent = ""; };
    stop.onclick = () => stopShell();
    run.onclick = async () => {
      if (shRunner) return;
      pre.textContent = "";
      run.disabled = true; stop.disabled = false; ed.readOnly = true;
      const runner = new BashRunner({
        name: "script.sh",
        write: (s) => write(s),
        clear: () => { pre.textContent = ""; },
        readLine: (prompt) => new Promise((resolve) => {
          if (prompt) write(prompt);
          const inp = el("input", "cin"); inp.type = "text"; inp.autocapitalize = "off"; inp.autocomplete = "off"; inp.spellcheck = false;
          pre.append(inp); inp.focus(); cons.scrollTop = cons.scrollHeight;
          shPending = resolve;
          inp.addEventListener("keydown", (ev) => {
            if (ev.key === "Enter") {
              ev.preventDefault(); const v = inp.value; inp.remove(); pre.append(document.createTextNode(v + "\n"));
              shPending = null; resolve(v);
            }
          });
        })
      });
      shRunner = runner;
      let code;
      try { code = await runner.run(ed.value); } catch (e) { write("\n[internal error: " + e.message + "]\n", "cmuted"); code = 1; }
      if (shRunner === runner) shRunner = null;
      write("\n[Script finished - exit status " + code + "]\n", "cmuted");
      run.disabled = locked(); stop.disabled = true; ed.readOnly = locked();
    };
    if (locked()) run.disabled = true;
  }

  // ============================================================
  //  KNOWLEDGE TEST (chat)
  // ============================================================
  function bubble(cls, text) { $("#knowledgeChat").append(el("div", "bubble " + cls, text)); }
  function renderViva() {
    const v = state.viva, n = v.questions.length, chat = $("#knowledgeChat");
    chat.innerHTML = "";
    v.questions.forEach((q, i) => {
      if (i > v.answers.length) return;
      bubble("bot", "Question " + (i + 1) + " of " + n + ":\n" + q);
      if (i < v.answers.length) bubble("me", v.answers[i]);
    });
    const done = v.answers.length >= n;
    if (done) bubble("bot", "That was the last question. Go back to the menu and submit your exam paper.");
    $("#knowledgeComposer").style.display = done || locked() ? "none" : "flex";
    chat.scrollTop = chat.scrollHeight;
  }
  function sendViva() {
    if (locked()) return;
    const input = $("#knowledgeInput"), t = input.value.trim();
    if (!t) return;
    state.viva.answers.push(t);
    input.value = ""; change(); renderViva(); input.focus();
  }

  // ============================================================
  //  START
  // ============================================================
  $("#title").textContent = CONFIG.EXAM_TITLE;
  document.title = CONFIG.EXAM_TITLE;

  $("#loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const err = $("#loginErr"), btn = $("#loginBtn");
    err.textContent = ""; btn.disabled = true; btn.textContent = "Checking...";
    try {
      await login($("#name").value.trim(), $("#sid").value.trim(), Number($("#col").value), $("#pass").value.trim());
      $("#pass").value = "";
      location.hash = "#menu"; route();
    } catch (ex) { err.textContent = ex.message; }
    btn.disabled = false; btn.textContent = "Start Exam";
  });
  $("#submitBtn").addEventListener("click", async (e) => {
    if (!confirm("Submit your exam paper now?")) return;
    const b = e.target; b.disabled = true; b.textContent = "Submitting...";
    try { await submit(); renderMenu(); }
    catch (ex) { alert("Could not submit: " + ex.message + "\nCheck your internet and press Submit again."); }
    b.textContent = "Submit Exam Paper"; b.disabled = locked() || !!(state.submittedAt && !state.edited);
  });
  $("#exitBtn").addEventListener("click", () => {
    if (!confirm("Log out on this device? You can log in again later and continue.")) return;
    localStorage.removeItem(KEY); state = null;
    $("#loginForm").reset(); location.hash = "#login"; route();
  });
  $("#lxPrev").addEventListener("click", () => showLinuxQ(Math.max(0, lxCur - 1)));
  $("#lxNext").addEventListener("click", () => showLinuxQ(Math.min(S().linux.length - 1, lxCur + 1)));
  $("#knowledgeSend").addEventListener("click", sendViva);
  $("#knowledgeInput").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendViva(); } });
  window.addEventListener("hashchange", route);
  load();
  // Do not trust stale local state as a login; a student must re-authenticate.
  if (state) { state = null; try { localStorage.removeItem(KEY); } catch (e) {} }
  route();
})();
