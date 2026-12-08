// ============================================================
// Exam configuration: question sets and examination settings
// ============================================================
const T = (name, children = []) => ({ name, children });
const CONFIG = {
  SCRIPT_URL: "https://script.google.com/a/macros/iit.du.ac.bd/s/AKfycby5gfOYEkDgsCDNDKb-zkmpaVKtNe99BJk5Wggs6Vxr-Ve_9aKoWizkOJRTaOxeVkpNsg/exec",
  EXAM_TITLE: "Linux Commands & Shell Scripting Lab Exam",
  DURATION_MIN: 60,
  KNOWLEDGE_COUNT: 5,
  KNOWLEDGE_POOL: [
    "A student claims that pwd and echo $PWD always produce the exact same output, even when inside a symbolic link directory. Do you agree? Why or why not?",
    "Suppose you are currently in /home/user/docs/reports and run cd ../../... What will be the output if you immediately run pwd?",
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
    "What will be the output of the following shell snippet?\\na=10\\nb=20\\necho $a+$b",
    "What will be the output of the following code?\\nx=5\\ny=2\\necho $((x / y))",
    "A student uses if [ $a > $b ] to compare two numbers 10 and 2 in a shell script and gets the wrong result (and an unexpected file named 2 created in the folder). Is their syntax correct? Why did this happen?",
    "What will be the output of this script if the user enters 0?\\nread num\\nif [ $num -gt 0 ]; then\\n    echo \"Positive\"\\nelif [ $num -lt 0 ]; then\\n    echo \"Negative\"\\nelse\\n    echo \"Zero\"\\nfi",
    "In Bash, if you write if [$a -eq 5] without spaces inside the brackets, is it valid syntax? Why does Bash complain?",
    "What will be the output of the following loop?\\nfor i in 1 2 3 4 5; do\\n    if [ $i -eq 3 ]; then\\n        continue\\n    fi\\n    echo -n \"$i \"\\ndone",
    "A student claims that [ \"05\" = \"5\" ] and [ \"05\" -eq \"5\" ] both evaluate to true in Bash. Do you agree?",
    "What will be the output of running ./myscript.sh alpha beta gamma if myscript.sh contains echo \"$# : $2\"?",
    "Suppose a command inside a shell script fails with a syntax error. What will be the value of $? immediately after that command runs?",
    "What will be the output of the following while loop?\\ncount=3\\nwhile [ $count -gt 0 ]; do\\n    echo $count\\n    count=$((count - 1))\\ndone",
    "A student writes read -p \"Enter age: \" $age in their script. Is this correct? What is wrong with $age here?",
    "What will be the output if you execute echo $((10 % 3)) in a shell script?",
    "Suppose a script checks if a file exists using if [ -f \"data.txt\" ]. What does -f specifically check, and how is it different from -d and -e?",
    "What will be the output of the following script?\\nstr=\"Linux\"\\nif [ -z \"$str\" ]; then\\n    echo \"Empty\"\\nelse\\n    echo \"Not Empty\"\\nfi",
    "A student creates a script with touch test.sh, writes code inside it using nano, and immediately tries to run ./test.sh, getting \"Permission denied\". Is the script corrupted, or what step did they miss?",
    "What will be the output of echo \"Result: $(expr 4 \\\\* 5)\"? Why is the backslash \\\\ required before * in expr?",
    "In a shell script, what is the difference between exit 0 and exit 1?",
    "What will be the output of the following script?\\nfor file in *.txt; do\\n    echo \"Processing $file\"\\ndone\\n(Assume there are NO .txt files in the current directory.)",
    "A classmate says, \"Once you make a shell script executable with chmod +x script.sh, you can run it from any directory simply by typing script.sh.\" Do you agree? Explain why or why not?"
  ],
  QUESTIONS: {
    green: {
      linux: [
        "Starting from your home folder (~), create the directory structure shown in the tree above (Documents, Downloads, and Desktop already exist, so create only the subdirectories inside them). Also, create an empty directory named temp inside bin, a file named config.cfg inside src, and a file named error.log inside archive.",
        "Suppose your terminal is currently opened inside the work folder. Display all files and directories inside the Downloads folder, including hidden files, sorted by modification time in long format.",
        "Suppose your terminal is opened in the src folder. A file named error.log exists inside the archive folder. Copy error.log into the ops folder using relative paths. Then move that copied file from ops into the bin folder and rename it to backup.log.",
        "Suppose your terminal is opened in the ops folder. Create a file named run.sh inside the bin folder, open it using nano to write echo \"System Ready\", save and exit, and then grant read, write, and execute permissions to the owner, and read-only permission to the group and others using numeric mode.",
        "Suppose your terminal is opened in the archive folder. Using a single command, create three folders named v1, v2, and v3 inside the dev folder. Then navigate directly to the v2 folder and print your current working directory.",
        "Suppose your terminal is opened in the logs folder. Write the text \"Server maintenance at midnight\" into a new file named notice.txt inside the work folder using echo, and then append \"Do not reboot\" to the same file without overwriting the first line.",
        "Suppose your terminal is opened in the Desktop folder. An empty folder named temp exists inside bin, and a non-empty folder named archive (containing error.log) exists inside logs. Delete both temp and archive using appropriate commands and explain why rmdir cannot be used for both.",
        "Suppose your terminal is opened in the bin folder. Create two empty files named app.py and test.py inside src using a single touch command. Then check the file permissions of all files inside src.",
        "Suppose your terminal is opened in the dev folder. Rename the ops folder (located under Documents) to operations, and simultaneously move config.cfg from src into this newly renamed operations folder.",
        "Suppose your terminal is opened in the archive folder. Navigate back to your Home (~) directory using the shortest possible cd command, and then list only the directories inside Documents with human-readable file sizes."
      ],
      shell: [
        "Write a shell script that takes the base and height of a triangle as input from the user, calculates the area of the triangle, and displays the result.",
        "Write a shell script that takes a number as input from the user and checks whether the number is positive, negative, or zero, then displays an appropriate message."
      ],
      tree: "Home (~)\n├── Documents\n│   ├── ops\n│   ├── logs\n│   │   ├── src\n│   │   ├── bin\n│   │   └── archive\n│   └── dev\n├── Downloads\n│   └── work\n└── Desktop"
    },
    pink: {
      linux: [
        "Suppose your terminal is opened in the audio folder. Using a single command, create three folders named lab1, lab2, and lab3 inside the cse folder. Then navigate to the lab3 folder and confirm your current location.",
        "Suppose your terminal is opened in the iso folder. Create a file named deploy.sh inside the backup folder, open it with nano to add the line echo \"Deployment Started\", save it, and then set permissions so that the owner has full access (rwx), the group has read and execute (r-x), and others have no permissions (---).",
        "Starting from your home folder (~), create the folder tree shown above (Documents, Downloads, and Desktop already exist). Additionally, create an empty folder named old inside eee, a file named syllabus.pdf inside cse, and a file named track1.mp3 inside audio.",
        "Suppose your terminal is opened in the cse folder. An empty directory named old exists in eee, and a file named track1.mp3 exists in audio. Remove both using relative paths and state the difference between the two removal commands used.",
        "Suppose your terminal is opened in the backup folder. Display all contents of the Documents directory recursively, showing hidden files and inode numbers in long listing format.",
        "Suppose your terminal is opened in the eee folder. Create a file named notes.txt inside the media folder and write \"Operating Systems Lab\" into it using echo. Then overwrite its content with \"Linux File System\" using echo and verify the final content.",
        "Suppose your terminal is opened in the media folder. A file named syllabus.pdf exists in the cse folder. Copy syllabus.pdf into the iso folder. Then move the copied file from iso to the backup folder and rename it course_outline.pdf.",
        "Suppose your terminal is opened in the courses folder. Jump directly to the audio folder using a single relative path, and once inside, create three empty files named a1.wav, a2.wav, and a3.wav at once.",
        "Suppose your terminal is opened in the Desktop folder. Rename the iso folder (inside Downloads) to images, and move track1.mp3 from audio into images.",
        "Suppose your terminal is opened in the cse folder. Remove write permission for the group and others from syllabus.pdf using symbolic mode (e.g., g-w,o-w), and verify the updated permissions using ls."
      ],
      shell: [
        "Write a shell script that takes the marks of three subjects from the user, calculates the total marks and average, and displays both values.",
        "Write a shell script that takes a year as input from the user and determines whether it is a leap year or not."
      ],
      tree: "Home (~)\n├── Documents\n│   └── courses\n│       ├── cse\n│       └── eee\n├── Downloads\n│   ├── media\n│   │   └── audio\n│   └── iso\n└── Desktop\n    └── backup"
    }
  }
};

(() => {
  "use strict";
  const KEY = "exam_state_v2";
  const $ = (s) => document.querySelector(s);
  let state = null, saveTimer = null, unsynced = false, saving = false;
  let sessionStarted = false, timeUpFired = false, submitting = false;
  const HOME = "/home/student";

  async function api(payload) {
    let res;
    try { res = await fetch(CONFIG.SCRIPT_URL, { method: "POST", body: JSON.stringify(payload) }); }
    catch (_) { throw new Error("Cannot reach the server. Check your internet connection and the Web App deployment."); }
    const raw = await res.text();
    try { return JSON.parse(raw); }
    catch (_) { throw new Error("Invalid server response. Check the Apps Script Web App deployment and /exec URL."); }
  }
  function persist() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function shuffle(a) {
    const x = a.slice();
    for (let i=x.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [x[i],x[j]]=[x[j],x[i]]; }
    return x;
  }
  function remainingMs() { return state.startTime + CONFIG.DURATION_MIN*60000 - (Date.now()+state.offset); }
  function locked() { return !!state && remainingMs() <= 0; }
  function fmt(ms) {
    const n=Math.max(0,Math.floor(ms/1000)), h=Math.floor(n/3600), m=Math.floor(n%3600/60), s=n%60;
    const p=x=>String(x).padStart(2,"0");
    return (h?p(h)+":":"")+p(m)+":"+p(s);
  }
  function payloadState() {
    return { linux:state.linux, shell:state.shell, knowledge:state.knowledge,
      submittedAt:state.submittedAt, edited:state.edited };
  }
  function setStatus(s) { const el=$("#saveStatus"); if(el) el.textContent=s; }

  async function login(name,id,col,pass) {
    if (!Number.isInteger(col)||col<1) throw new Error("Column no must be a positive whole number.");
    const r=await api({action:"login",id,name,col,passcode:pass});
    if (!r.ok) throw new Error(r.error||"Login failed.");
    let s=r.state;
    if (!s) {
      s={linux:[],shell:["",""],knowledge:{questions:shuffle(CONFIG.KNOWLEDGE_POOL).slice(0,CONFIG.KNOWLEDGE_COUNT),answers:[]},submittedAt:null,edited:false};
    }
    s.linux=Array.isArray(s.linux)?s.linux:[];
    while(s.linux.length<10) s.linux.push({commands:[],cwd:"",transcript:[]});
    s.shell=Array.isArray(s.shell)?s.shell:["",""];
    while(s.shell.length<2) s.shell.push("");
    s.knowledge=s.knowledge||{questions:[],answers:[]};
    if (s.knowledge.version !== "v2-50") {
      s.knowledge={version:"v2-50",questions:shuffle(CONFIG.KNOWLEDGE_POOL).slice(0,CONFIG.KNOWLEDGE_COUNT),answers:[]};
    }
    s.knowledge.questions=s.knowledge.questions||shuffle(CONFIG.KNOWLEDGE_POOL).slice(0,CONFIG.KNOWLEDGE_COUNT);
    s.knowledge.answers=s.knowledge.answers||[];
    state=Object.assign(s,{id,name:r.name||name,col:r.col,set:r.set,passcode:pass,startTime:r.startTime,offset:r.serverNow-Date.now()});
    persist(); unsynced=false; timeUpFired=false;
  }
  function changed() {
    state.edited=true; persist(); unsynced=true; setStatus("Saving…");
    clearTimeout(saveTimer); saveTimer=setTimeout(sync,900);
  }
  async function sync() {
    if(!unsynced||saving||!state)return;
    saving=true; unsynced=false;
    try {
      const r=await api({action:"save",id:state.id,passcode:state.passcode,state:payloadState()});
      if(!r.ok) throw new Error(r.error||"Save failed");
      setStatus("Saved ✓");
    } catch(e) { unsynced=true; setStatus("Not saved — retrying"); }
    saving=false;
  }
  function buildFields() {
    const f=[];
    state.linux.forEach((q,i)=>f.push(["Linux Q"+(i+1)+" Commands",q.commands.join("\n")]));
    state.shell.forEach((code,i)=>f.push(["Shell Script Q"+(i+11),code]));
    state.knowledge.questions.forEach((q,i)=>{
      f.push(["Knowledge Q"+(i+1)+" Question",q]);
      f.push(["Knowledge Q"+(i+1)+" Answer",state.knowledge.answers[i]||""]);
    });
    return f;
  }
  async function submit() {
    if(submitting)return;
    submitting=true; clearTimeout(saveTimer);
    try {
      const r=await api({action:"submit",id:state.id,passcode:state.passcode,state:payloadState(),fields:buildFields()});
      if(!r.ok)throw new Error(r.error||"Submit failed");
      state.submittedAt=r.submittedAt; state.edited=false; unsynced=false; persist(); setStatus("Submitted ✓");
    } finally { submitting=false; }
  }
  function tick() {
    if(!state)return;
    const ms=remainingMs(), el=$("#timer");
    el.textContent=ms>0?"⏱ "+fmt(ms):"Time is over";
    el.classList.toggle("warn",ms>0&&ms<300000);
    if(ms<=0&&!timeUpFired) {
      timeUpFired=true;
      if(!state.submittedAt||state.edited) submit().then(()=>{alert("Time is over. Your exam has been submitted.");route();}).catch(()=>{timeUpFired=false;});
      else route();
    }
  }

  // Virtual Linux filesystem. Each question gets a clean independent filesystem.
  function node(type, content="") { return {type,content,children:{},mode:type==="dir"?"755":"644",inode:Math.floor(Math.random()*900000+100000),mtime:Date.now()}; }
  function addPath(root,path,type="dir",content="") {
    const parts=path.split("/").filter(Boolean); let cur=root;
    parts.forEach((part,i)=>{ if(!cur.children[part])cur.children[part]=i===parts.length-1?node(type,content):node("dir"); cur=cur.children[part]; });
  }
  function makeFS(set, questionIndex=0) {
    const root=node("dir"), home=node("dir");
    root.children.home=home; home.children.student=node("dir");
    const h=home.children.student;
    ["Documents","Downloads","Desktop"].forEach(x=>h.children[x]=node("dir"));
    if(set==="green") {
      if(questionIndex!==0) {
        addPath(h,"Documents/ops"); addPath(h,"Documents/logs/src"); addPath(h,"Documents/logs/bin");
        addPath(h,"Documents/logs/archive"); addPath(h,"Documents/dev"); addPath(h,"Downloads/work");
        if(questionIndex===2) addPath(h,"Documents/logs/archive/error.log","file");
        if(questionIndex===3) addPath(h,"Documents/logs/bin");
        if(questionIndex===6) { addPath(h,"Documents/logs/bin/temp"); addPath(h,"Documents/logs/archive/error.log","file"); }
        if(questionIndex===8) addPath(h,"Documents/logs/src/config.cfg","file");
      }
    } else {
      if(questionIndex!==2) {
        addPath(h,"Documents/courses/cse"); addPath(h,"Documents/courses/eee");
        addPath(h,"Downloads/media/audio"); addPath(h,"Downloads/iso"); addPath(h,"Desktop/backup");
      }
      if(questionIndex===3) { addPath(h,"Documents/courses/eee/old"); addPath(h,"Downloads/media/audio/track1.mp3","file"); }
      if([6,9].includes(questionIndex)) addPath(h,"Documents/courses/cse/syllabus.pdf","file");
      if(questionIndex===8) addPath(h,"Downloads/media/audio/track1.mp3","file");
    }
    return {root,cwd:HOME};
  }
  function normPath(path,cwd,fs) {
    let p=String(path||"").replace(/^~(?=\/|$)/,HOME);
    if(!p.startsWith("/"))p=cwd+"/"+p;
    const out=[];
    p.split("/").forEach(x=>{if(!x||x===".")return;if(x==="..")out.pop();else out.push(x);});
    return "/"+out.join("/");
  }
  function getNode(fs,path) {
    let cur=fs.root;
    for(const part of path.split("/").filter(Boolean)){if(cur.type!=="dir"||!cur.children[part])return null;cur=cur.children[part];}
    return cur;
  }
  function parentNode(fs,path) {
    const n=normPath(path,"/",fs), ix=n.lastIndexOf("/");
    return {parent:getNode(fs,n.slice(0,ix)||"/"),name:n.slice(ix+1),path:n};
  }
  function fmtPerm(mode,type) {
    const m=parseInt(mode,8)||644, chars=["---","--x","-w-","-wx","r--","r-x","rw-","rwx"];
    return (type==="dir"?"d":"-")+chars[(m>>6)&7]+chars[(m>>3)&7]+chars[m&7];
  }
  function tokenize(line) {
    const a=[]; let cur="",q=null,esc=false;
    for(const c of line){if(esc){cur+=c;esc=false;}else if(c==="\\"){esc=true;}else if(q){if(c===q)q=null;else cur+=c;}else if(c==="'"||c==='"')q=c;else if(/\s/.test(c)){if(cur){a.push(cur);cur="";}}else cur+=c;}
    if(cur)a.push(cur);return a;
  }
  function runCommand(fs,line) {
    const original=line.trim(); if(!original)return "";
    // Support simple command chains separated by ;.
    if(original.includes(";"))return original.split(";").map(x=>runCommand(fs,x)).filter(Boolean).join("\n");
    const args=tokenize(original), cmd=args.shift(), flags=args.filter(x=>x.startsWith("-")&&x!=="-"), paths=args.filter(x=>!x.startsWith("-"));
    const resolve=p=>normPath(p,fs.cwd,fs), out=(s="")=>s;
    if(cmd==="pwd")return fs.cwd;
    if(cmd==="cd") {fs.cwd=normPath(args[0]||HOME,fs.cwd,fs);return getNode(fs,fs.cwd)?.type==="dir"?(fs.cwd=""+fs.cwd,""):"bash: cd: "+(args[0]||"~")+": No such file or directory";}
    if(cmd==="mkdir") {
      const ps=args.filter(x=>!x.startsWith("-")), parents=args.includes("-p");
      for(const p of ps){
        const full=resolve(p), parts=full.split("/").filter(Boolean);let cur=fs.root;
        for(let i=0;i<parts.length;i++){
          const part=parts[i],last=i===parts.length-1;
          if(!cur.children[part]){
            if(!parents&&!last)return "mkdir: cannot create directory '"+p+"': No such file or directory";
            cur.children[part]=node("dir");
          } else if(last&&!parents)return "mkdir: cannot create directory '"+p+"': File exists";
          if(cur.children[part].type!=="dir")return "mkdir: cannot create directory '"+p+"': File exists";
          cur=cur.children[part];
        }
      }return "";
    }
    if(cmd==="touch") {for(const p of paths){const z=parentNode(fs,resolve(p));if(!z.parent||z.parent.type!=="dir")return "touch: cannot touch '"+p+"': No such file or directory";if(!z.parent.children[z.name])z.parent.children[z.name]=node("file");}return "";}
    if(cmd==="echo") {
      const red=original.match(/(>>|>)\s*(.+)$/); if(red){const msg=original.slice(4,red.index).trim().replace(/^["']|["']$/g,"");const p=red[2].trim().replace(/^["']|["']$/g,"");const z=parentNode(fs,resolve(p));if(!z.parent)return "bash: "+p+": No such file or directory";const old=z.parent.children[z.name];if(old&&old.type!=="file")return "bash: "+p+": Is a directory";if(!old)z.parent.children[z.name]=node("file",msg);else if(red[1]===">>")old.content+=(old.content?"\n":"")+msg;else old.content=msg;return "";}
      return args.join(" ");
    }
    if(cmd==="cat"||cmd==="head"||cmd==="tail") {const p=paths[0];const n=p&&getNode(fs,resolve(p));if(!n)return "cat: "+(p||"")+": No such file or directory";if(n.type!=="file")return cmd+": "+p+": Is a directory";const lines=n.content.split("\n");if(cmd==="head"){const k=Number((args.find(x=>/^-n\d+$/.test(x))||"").replace("-n",""))||10;return lines.slice(0,k).join("\n");}if(cmd==="tail"){const k=Number((args.find(x=>/^-n\d+$/.test(x))||"").replace("-n",""))||10;return lines.slice(-k).join("\n");}return n.content;}
    if(cmd==="ls") {
      if(args.includes("-d") && args.some(x=>x.includes("*/"))){
        const dir=getNode(fs,fs.cwd);return Object.entries(dir.children).filter(([k,v])=>v.type==="dir"&&!k.startsWith(".")).map(([k])=>k+"/").join("  ");
      }
      const target=paths[0]?resolve(paths[0]):fs.cwd, n=getNode(fs,target);if(!n)return "ls: cannot access '"+(paths[0]||target)+"': No such file or directory";
      if(n.type==="file")return n.name||target.split("/").pop();
      let entries=Object.entries(n.children);if(!args.some(x=>x.includes("a")))entries=entries.filter(([k])=>!k.startsWith("."));
      if(args.some(x=>x.includes("t")))entries.sort((a,b)=>b[1].mtime-a[1].mtime);
      if(args.some(x=>x.includes("R")))return recursiveList(fs,target);
      if(args.some(x=>x.includes("l")))return entries.map(([k,v])=>`${fmtPerm(v.mode,v.type)} 1 student student ${String(v.content.length).padStart(4)} Dec 08 08:00 ${k}`).join("\n");
      return entries.map(x=>x[0]).join("  ");
    }
    if(cmd==="cp"||cmd==="mv") {
      if(paths.length<2)return cmd+": missing file operand";
      const src=resolve(paths[0]), dst=resolve(paths[1]), sn=getNode(fs,src);if(!sn)return cmd+": cannot stat '"+paths[0]+"': No such file or directory";
      let dest=dst, dn=getNode(fs,dst);if(dn&&dn.type==="dir")dest=dst+"/"+src.split("/").pop();
      const z=parentNode(fs,dest);if(!z.parent)return cmd+": cannot create '"+paths[1]+"': No such file or directory";
      const clone=o=>JSON.parse(JSON.stringify(o));
      if(cmd==="cp"){z.parent.children[z.name]=clone(sn);}else{const sp=parentNode(fs,src);delete sp.parent.children[sp.name];z.parent.children[z.name]=sn;}return "";
    }
    if(cmd==="rm"||cmd==="rmdir") {
      for(const p of paths){const path=resolve(p),z=parentNode(fs,path),n=z.parent&&z.parent.children[z.name];if(!n)return cmd+": cannot remove '"+p+"': No such file or directory";
        if(cmd==="rmdir"&&(n.type!=="dir"||Object.keys(n.children).length))return "rmdir: failed to remove '"+p+"': Directory not empty";
        if(cmd==="rm"&&n.type==="dir"&&!args.some(x=>x.includes("r")))return "rm: cannot remove '"+p+"': Is a directory";
        delete z.parent.children[z.name];}return "";
    }
    if(cmd==="chmod") {const mode=args[0],p=args[1],n=p&&getNode(fs,resolve(p));if(!n)return "chmod: cannot access '"+(p||"")+"': No such file or directory";if(/^[0-7]{3,4}$/.test(mode))n.mode=mode.slice(-3);else if(/^[ugoa]*[+-][rwx]+$/.test(mode)){const who=mode.match(/^[ugoa]*/)[0]||"a",op=mode.match(/[+-]/)[0],bits=mode.slice(mode.indexOf(op)+1);let m=parseInt(n.mode,8);for(const [i,w] of ["u","g","o"].entries())if(who.includes(w)||who==="a"){const shift=6-i*3, val=(bits.includes("r")?4:0)|(bits.includes("w")?2:0)|(bits.includes("x")?1:0);m=op==="+"?m|(val<<shift):m&~(val<<shift);}n.mode=m.toString(8).padStart(3,"0");}return "";}
    if(cmd==="nano"||cmd==="vi"||cmd==="vim")return "Interactive editor is not available in this simulator. Use: echo \"text\" > filename";
    if(cmd==="clear")return "__CLEAR__";
    if(cmd==="whoami")return "student";
    if(cmd==="man")return "Manual pages are not included in this exam terminal.";
    return "bash: "+cmd+": command not found";
  }
  function recursiveList(fs,path,prefix="") {
    const n=getNode(fs,path);if(!n)return "";let out="";
    for(const [k,v] of Object.entries(n.children)){out+=`${fmtPerm(v.mode,v.type)} ${v.inode} ${k}\n`;if(v.type==="dir")out+=recursiveList(fs,path+"/"+k,prefix+"  ");}
    return out.trimEnd();
  }
  function startingDir(set,q) {
    const m=set==="green"?[
      HOME,HOME+"/Downloads/work",HOME+"/Documents/logs/src",HOME+"/Documents/ops",
      HOME+"/Documents/logs/archive",HOME+"/Documents/logs",HOME+"/Desktop",
      HOME+"/Documents/logs/bin",HOME+"/Documents/dev",HOME+"/Documents/logs/archive"
    ]:[
      HOME+"/Downloads/media/audio",HOME+"/Downloads/iso",HOME,HOME+"/Documents/courses/cse",
      HOME+"/Desktop/backup",HOME+"/Documents/courses/eee",HOME+"/Downloads/media",
      HOME+"/Documents/courses",HOME+"/Desktop",HOME+"/Documents/courses/cse"
    ];
    return m[q]||HOME;
  }
  function terminalRun(questionIndex,command) {
    if(locked())return;
    const saved=state.linux[questionIndex];
    const fs=makeFS(state.set,questionIndex); fs.cwd=startingDir(state.set,questionIndex);
    // Replay prior commands to reconstruct this question's private filesystem.
    const history=saved.commands||[];
    let output="";
    history.forEach(c=>{output=runCommand(fs,c);});
    const result=runCommand(fs,command);
    saved.commands.push(command); saved.cwd=fs.cwd;
    saved.transcript.push({command,output:result==="__CLEAR__"?"":result});
    changed(); return {output:result==="__CLEAR__"?"":result,cwd:fs.cwd,clear:result==="__CLEAR__"};
  }

  function renderMenu() {
    const l=state.linux.reduce((n,q)=>n+(q.commands.length?1:0),0);
    $("#linuxInfo").textContent=l+" of 10 questions attempted";
    $("#shellInfo").textContent=state.shell.filter(x=>x.trim()).length+" of 2 scripts written";
    $("#knowledgeInfo").textContent=state.knowledge.answers.length+" of "+state.knowledge.questions.length+" answered";
    const msg=$("#msg");msg.className="";msg.textContent="";
    $("#submitBtn").disabled=locked()||!!(state.submittedAt&&!state.edited);
    if(locked()){msg.textContent="Time is over. Your exam has been submitted.";msg.className="ok";}
    else if(state.submittedAt){msg.textContent="Submitted at "+new Date(state.submittedAt).toLocaleTimeString()+(state.edited?" (answers changed; submit again to update)":"");msg.className="ok";}
  }
  function route() {
    let p=(location.hash||"#menu").slice(1);
    const pages=["login","menu","linux","shell","knowledge"];
    if(!pages.includes(p))p="menu";if(!state)p="login";else if(p==="login")p="menu";
    if(location.hash!=="#"+p){location.replace("#"+p);return;}
    pages.forEach(x=>$("#page-"+x).hidden=x!==p);
    if(!state){document.body.className="neutral";$("#topbar").hidden=true;}
    else {
      document.body.className=state.set;$("#topbar").hidden=false;
      $("#who-name").textContent=state.name;$("#who-id").textContent=state.id;
      $("#who-set").textContent="Set "+state.set.toUpperCase();
      if(!sessionStarted){sessionStarted=true;setInterval(tick,1000);setInterval(sync,10000);window.addEventListener("beforeunload",()=>{if(unsynced)sync();});}
      tick();
    }
    if(p==="menu")renderMenu();
    if(p==="linux")renderLinux();
    if(p==="shell")renderShell();
    if(p==="knowledge")renderKnowledge();
    window.scrollTo(0,0);
  }
  function renderLinux() {
    $("#treeText").textContent=CONFIG.QUESTIONS[state.set].tree;
    const list=$("#linuxList");list.innerHTML="";
    CONFIG.QUESTIONS[state.set].linux.forEach((q,i)=>{
      const card=document.createElement("section");card.className="question-card";
      const title=document.createElement("h3");title.textContent="Question "+(i+1);
      const prompt=document.createElement("p");prompt.textContent=q;
      const start=document.createElement("div");start.className="start-dir";start.textContent="Starting directory: "+startingDir(state.set,i).replace(HOME,"~");
      const terminal=document.createElement("div");terminal.className="terminal";
      const output=document.createElement("div");output.className="terminal-output";
      const saved=state.linux[i];
      saved.transcript.forEach(item=>appendTerminalLine(output,item.command,item.output));
      const form=document.createElement("form");form.className="terminal-input";
      const promptSpan=document.createElement("span");promptSpan.textContent="student@exam:"+shortPath(saved.cwd||startingDir(state.set,i))+"$";
      const input=document.createElement("input");input.type="text";input.placeholder="Enter Linux command…";input.autocomplete="off";input.disabled=locked();
      const run=document.createElement("button");run.type="submit";run.textContent="Run";run.disabled=locked();
      form.append(promptSpan,input,run);
      form.addEventListener("submit",e=>{
        e.preventDefault();const cmd=input.value.trim();if(!cmd)return;
        const result=terminalRun(i,cmd);
        if(result.clear)output.innerHTML="";
        else appendTerminalLine(output,cmd,result.output);
        promptSpan.textContent="student@exam:"+shortPath(result.cwd)+"$";input.value="";output.scrollTop=output.scrollHeight;
      });
      terminal.append(output,form);card.append(title,prompt,start,terminal);list.append(card);
    });
  }
  function appendTerminalLine(el,cmd,out) {
    const line=document.createElement("div");line.className="terminal-command";line.textContent="$ "+cmd;el.append(line);
    if(out){const result=document.createElement("div");result.className="terminal-result";result.textContent=out;el.append(result);}
  }
  function shortPath(p){return p===HOME?"~":p.replace(HOME,"~");}
  function renderShell() {
    const list=$("#shellList");list.innerHTML="";
    CONFIG.QUESTIONS[state.set].shell.forEach((q,i)=>{
      const card=document.createElement("section");card.className="question-card";
      const title=document.createElement("h3");title.textContent="Question "+(i+11);
      const prompt=document.createElement("p");prompt.textContent=q;
      const editor=document.createElement("textarea");editor.className="code-editor";editor.spellcheck=false;
      editor.placeholder="#!/bin/bash\n# Write your solution here…";editor.value=state.shell[i];editor.readOnly=locked();
      editor.addEventListener("input",()=>{state.shell[i]=editor.value;changed();});
      const run=document.createElement("button");run.className="run-script";run.textContent="▶ Run Script";run.disabled=locked();
      const consoleBox=document.createElement("div");consoleBox.className="script-console";
      const consoleTitle=document.createElement("b");consoleTitle.textContent="Console";
      const consoleOutput=document.createElement("pre");consoleOutput.textContent="Run your script to see its output.";
      run.addEventListener("click",async()=>{
        const code=editor.value;state.shell[i]=code;changed();
        const result=await executeBashSubset(code);
        consoleOutput.textContent=result;consoleBox.classList.add("has-output");
      });
      consoleBox.append(consoleTitle,consoleOutput);card.append(title,prompt,editor,run,consoleBox);list.append(card);
    });
  }

  // Safe browser-side teaching interpreter for the Bash constructs used in the lab.
  async function executeBashSubset(code) {
    const lines=code.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith("#"));
    const vars={}, output=[];let inputQueue=[];
    const substitute=s=>s.replace(/\$\(\((.*?)\)\)/g,(_,expr)=>String(safeMath(expr,vars)))
      .replace(/\$\{?([A-Za-z_]\w*|\d+)\}?/g,(_,k)=>vars[k]??"");
    const runEcho=s=>{let x=s.replace(/^echo\s*/,"").replace(/\\n/g,"\n").replace(/\\t/g,"\t");x=substitute(x).replace(/^["']|["']$/g,"");output.push(x);};
    for(let i=0;i<lines.length;i++){
      let line=lines[i];
      if(/^read\b/.test(line)){
        const m=line.match(/read\s+(?:-p\s+["']([^"']*)["']\s+)?([A-Za-z_]\w*)/);
        if(m){if(m[1])output.push(m[1]);const val=prompt(m[1]||"Enter "+m[2]+":");vars[m[2]]=val??"";}
      } else if(/^echo\b/.test(line)){runEcho(line);}
      else if(/^([A-Za-z_]\w*)=/.test(line)){const m=line.match(/^([A-Za-z_]\w*)=(.*)$/);vars[m[1]]=substitute(m[2].replace(/^["']|["']$/g,""));}
      else if(/^if\b/.test(line)){
        const block=[];let depth=1;
        while(++i<lines.length&&depth){if(/^if\b/.test(lines[i]))depth++;if(/^fi\b/.test(lines[i]))depth--;if(depth)block.push(lines[i]);}
        const first=line.replace(/^if\s+/,"").replace(/;\s*then$/,"").replace(/\s+then$/,"");
        const branches=[{condition:first,body:[]}];
        for(const b of block){
          if(/^elif\b/.test(b)) branches.push({condition:b.replace(/^elif\s+/,"").replace(/;\s*then$/,"").replace(/\s+then$/,""),body:[]});
          else if(/^else\b/.test(b)) branches.push({condition:null,body:[]});
          else if(!/^then\b|^fi\b/.test(b)) branches[branches.length-1].body.push(b);
        }
        const chosen=branches.find(branch=>branch.condition===null||evaluateTest(branch.condition,vars));
        for(const b of (chosen?chosen.body:[])){
          if(/^echo\b/.test(b))runEcho(b);
          else if(/^([A-Za-z_]\w*)=/.test(b)){const m=b.match(/^([A-Za-z_]\w*)=(.*)$/);vars[m[1]]=substitute(m[2]);}
        }
      } else if(line==="then"||line==="fi"||line==="else"||line===":"){}
      else if(line.startsWith("printf")){runEcho("echo "+line.replace(/^printf\s*/,""));}
      else if(line.startsWith("exit"))break;
      else output.push("bash: unsupported syntax: "+line);
    }
    return output.join("\n")||"(No output)";
  }
  function safeMath(expr,vars) {
    let e=expr.replace(/\$([A-Za-z_]\w*)/g,(_,k)=>Number(vars[k]||0)).replace(/\b([A-Za-z_]\w*)\b/g,(_,k)=>/^\d+$/.test(k)?k:(k in vars?Number(vars[k]):0));
    if(!/^[\d+\-*/%().\s]+$/.test(e))return 0;
    try {
      const tokens=e.match(/\d+(?:\.\d+)?|[()+*/%-]/g)||[];
      let pos=0;
      function atom(){const t=tokens[pos++];if(t==="("){const v=add();pos++;return v;}if(t==="-")return -atom();return Number(t);}
      function mul(){let v=atom();while(["*","/","%"].includes(tokens[pos])){const op=tokens[pos++],r=atom();v=op==="*"?v*r:op==="/"?v/r:v%r;}return v;}
      function add(){let v=mul();while(["+","-"].includes(tokens[pos])){const op=tokens[pos++],r=mul();v=op==="+"?v+r:v-r;}return v;}
      return add();
    } catch(_){return 0;}
  }
  function evaluateTest(expr,vars) {
    const arithmetic=expr.match(/\(\(\s*(.*?)\s*\)\)/);
    if(arithmetic){
      const e=arithmetic[1].replace(/\$([A-Za-z_]\w*)/g,(_,k)=>Number(vars[k]||0));
      const m=e.match(/^(.+?)\s*(==|!=|>=|<=|>|<)\s*(.+)$/);
      if(m){const x=safeMath(m[1],vars),y=safeMath(m[3],vars);return m[2]==="=="?x===y:m[2]==="!="?x!==y:m[2]===">"?x>y:m[2]==="<"?x<y:m[2]===">="?x>=y:x<=y;}
      return !!safeMath(e,vars);
    }
    const m=expr.match(/\[\s*(.*?)\s*\]/);if(!m)return false;
    const raw=m[1].replace(/\$\(\((.*?)\)\)/g,(_,e)=>String(safeMath(e,vars)));
    const a=raw.trim().split(/\s+/).map(x=>x.replace(/^["']|["']$/g,"").replace(/^\$/,"")).map(x=>vars[x]??x);
    const [x,op,y]=a;const n=Number(x),v=Number(y);
    if(op==="-gt")return n>v;if(op==="-lt")return n<v;if(op==="-ge")return n>=v;if(op==="-le")return n<=v;
    if(op==="-eq")return n===v;if(op==="-ne")return n!==v;if(op==="="||op==="==")return String(x)===String(y);return false;
  }
  function renderKnowledge() {
    const v=state.knowledge,chat=$("#knowledgeChat");chat.innerHTML="";
    v.questions.forEach((q,i)=>{
      addBubble(chat,"bot","Question "+(i+1)+" of "+v.questions.length+":\n"+q);
      if(i<v.answers.length)addBubble(chat,"me",v.answers[i]);
    });
    const done=v.answers.length>=v.questions.length;
    $("#knowledgeComposer").hidden=done||locked();
    $("#knowledgeInput").disabled=locked();
    if(done)addBubble(chat,"bot","That was the last question. Knowledge test completed. Return to the menu to submit your exam.");
    chat.scrollTop=chat.scrollHeight;
  }
  function addBubble(parent,cls,txt){const b=document.createElement("div");b.className="bubble "+cls;b.textContent=txt;parent.append(b);}
  function sendKnowledge() {
    if(locked())return;const input=$("#knowledgeInput"),value=input.value.trim();if(!value)return;
    state.knowledge.answers.push(value);input.value="";changed();renderKnowledge();input.focus();
  }

  $("#title").textContent=CONFIG.EXAM_TITLE;document.title=CONFIG.EXAM_TITLE;
  $("#loginForm").addEventListener("submit",async e=>{
    e.preventDefault();const btn=$("#loginBtn"),err=$("#loginErr");err.textContent="";btn.disabled=true;btn.textContent="Checking…";
    try{await login($("#name").value.trim(),$("#sid").value.trim(),Number($("#col").value),$("#pass").value.trim());$("#pass").value="";location.hash="#menu";route();}
    catch(ex){err.textContent=ex.message;}finally{btn.disabled=false;btn.textContent="Start Exam";}
  });
  $("#submitBtn").addEventListener("click",async()=>{
    if(!confirm("Submit your exam paper now?"))return;const b=$("#submitBtn");b.disabled=true;b.textContent="Submitting…";
    try{await submit();renderMenu();}catch(ex){alert("Could not submit: "+ex.message);}finally{b.textContent="Submit Exam Paper";b.disabled=locked()||!!(state.submittedAt&&!state.edited);}
  });
  $("#exitBtn").addEventListener("click",()=>{
    if(!confirm("Log out on this device? Your progress remains saved on the server."))return;
    localStorage.removeItem(KEY);state=null;$("#loginForm").reset();location.hash="#login";route();
  });
  $("#knowledgeSend").addEventListener("click",sendKnowledge);
  $("#knowledgeInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendKnowledge();}});
  window.addEventListener("hashchange",route);
  try{state=JSON.parse(localStorage.getItem(KEY));}catch(_){state=null;}
  // Do not trust stale local state as a login; a student must re-authenticate.
  if(state){const cached=state;state=null;localStorage.removeItem(KEY);}
  route();
})();
