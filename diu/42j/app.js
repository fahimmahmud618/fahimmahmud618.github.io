        [
          "Code Block Indentation",
          "Check if n is even and print \"Even\" or \"Odd\".",
          "n = 7\nif n % 2 == 0:\nprint(\"Even\")\nelse:\nprint(\"Odd\")"
        ],
        [
          "Updating Loop Variable",
          "Print \"Hi\" 3 times using a while loop.",
          "step = 1\nwhile step <= 3:\n    print(\"Hi\")"
        ],
        [
          "Stopping Condition",
          "Loop from 1 to 8 and stop when the number reaches 5.",
          "for num in range(1, 9):\n    if num = 5:\n        break\n    print(num)"
        ],
        [
          "Reversing Text",
          "Print \"Code\" in reverse.",
          "text = \"Code\"\nprint(text[::-0])"
        ],
        [
          "Single-Item Tuple",
          "Create a single-element tuple holding \"mango\" and print its type.",
          "item = (\"mango\")\nprint(type(item))"
        ],
        [
          "Updating & Removing Dictionary Items",
          "Set \"pen\" to 12 and remove \"ruler\" from bag.",
          "bag = {\"pen\": 4, \"ruler\": 1}\nbag[\"pen\"] == 12\nbag.remove(\"ruler\")\nprint(bag)"
        ],
        [
          "N-Queen Diagonal Check",
          "Check if two queens at column 1 (row r1 = 2) and column 3 (row r3 = 0) attack diagonally.",
          "r1 = 2\nr3 = 0\nif r1 - r3 == 1 - 3:\n    print(\"Diagonal attack\")"
        ]
      ]
    }
  },
  "VIVA_POOL": [
    "What is Python, and why do we use the print() function?",
    "What are the basic data types in Python like int, float, str, and bool?",
    "How do you check the data type of a value using type()?",
    "Is it correct to write \"Alice\" = name? Why or why not?",
    "Do you agree that a variable can store 10 first and then \"ten\" later?",
    "What are two simple rules for naming a variable in Python?",
    "Why can't you use a Python keyword like if, for, or while as a variable name?",
    "What is None in Python?",
    "What is the output of print(+5) and print(-5)?",
    "What is the difference between 5 / 2 and 5 // 2?",
    "What is the output of print(10 // 3) and print(10 % 3)?",
    "What does the % (modulus) operator give you?",
    "What is the output of print(2 ** 3)?",
    "What is the difference between -3 ** 2 and (-3) ** 2? What do they print?",
    "What is the difference between = and ==?",
    "What does x += 5 mean in short?",
    "What is the output of print(3 in [1, 2, 3, 4])?",
    "What is the output of print(9 not in [1, 2, 3, 4])?",
    "What is the output of print(True and False) and print(True or False)?",
    "What is the output of print(not True)?",
    "What is the output of print(2 + 3 * 4)?",
    "Why does input() return a string even when you type a number like 25?",
    "How do you convert user input into an integer or a float?",
    "What happens if you run int(\"abc\") or int(\"12.5\")?",
    "What is the output of print(int(7.9)) and print(float(7))?",
    "Why is indentation important in Python?",
    "What happens in an if statement with no else when the condition is False?",
    "Why might if-elif-else be easier to read than many nested if statements?",
    "In an if-elif-else statement, how many blocks run when a condition is matched?",
    "When is a for loop a good choice, and when is a while loop used?",
    "What is an infinite loop?",
    "What does break do inside a loop?",
    "What does continue do inside a loop?",
    "Is it correct to put continue before updating the counter in a while loop? Why?",
    "What numbers does range(4) generate?",
    "What is the output of for i in range(1, 4): print(i)?",
    "What is the difference between positive indexing (starting at 0) and negative indexing (starting at -1) in a string?",
    "What error do you get if you use a string index that is out of range?",
    "What is the output of s = \"Python\"; print(s[0:2]) and print(s[-1])?",
    "What does it mean that a string cannot be changed (s[0] = \"J\" gives an error)?",
    "What do lower(), upper(), strip(), and replace() do on a string?",
    "What do ord() and chr() do?",
    "What is the main difference between a list [...] and a tuple (...)?",
    "What do append(), remove(), sort(), and reverse() do on a list?",
    "Why do you need a comma in (\"apple\",) to make a one-item tuple?",
    "How can you change a value in a tuple if tuples cannot be changed directly?",
    "What is tuple unpacking? Give a quick example.",
    "What is a dictionary, and what does get() do if a key is not found?",
    "How do you get all keys and values from a dictionary using items()?",
    "In a simple genetic algorithm, what does crossover do between two parents, and what does a fitness score measure?"
  ]
};
(() => {
  "use strict";
  const KEY="python_exam_state_v1", VER=1, PAGES=["login","menu","coding","correction","knowledge"];
  let state=null, unsynced=false, saving=false, saveTimer=null, submitting=false, timeUpFired=false, sessionStarted=false;
  let codingIndex=0, correctionIndex=0;
  const $=(s,r=document)=>r.querySelector(s);
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
  const S=()=>CONFIG.SETS[state.set];
  async function api(payload){
    let res;try{res=await fetch(CONFIG.SCRIPT_URL,{method:"POST",body:JSON.stringify(payload)});}
    catch(e){throw Error("Cannot reach the exam server. Check the internet connection.");}
    const txt=await res.text();try{return JSON.parse(txt);}catch(e){throw Error("The server response was invalid. Ask the teacher to check the Apps Script deployment.");}
  }
  function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function payloadState(){return {v:VER,coding:state.coding,correction:state.correction,viva:state.viva,submittedAt:state.submittedAt,edited:state.edited};}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
  function setStatus(t){$("#saveStatus").textContent=t;}
  function remainingMs(){return state.startTime+CONFIG.DURATION_MIN*60000-(Date.now()+state.offset);}
  function locked(){return state&&remainingMs()<=0;}
  function fmt(ms){const n=Math.max(0,Math.floor(ms/1000)),h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60,p=x=>String(x).padStart(2,"0");return(h?p(h)+":":"")+p(m)+":"+p(s);}
  function change(){state.edited=true;persist();unsynced=true;setStatus("Saving…");clearTimeout(saveTimer);saveTimer=setTimeout(sync,1000);}
  async function sync(){
    if(!state||!unsynced||saving)return;saving=true;unsynced=false;
    try{const r=await api({action:"save",id:state.id,passcode:state.passcode,state:payloadState()});if(!r.ok)throw Error(r.error);setStatus("Saved ✓");}
    catch(e){unsynced=true;setStatus("Not saved — retrying…");}finally{saving=false;}
  }

 // Python Programming Lab Assessment
// Student set assignment: odd column = Set Green; even column = Set Pink.
const CONFIG = {
  "SCRIPT_URL": "https://script.google.com/macros/s/AKfycbxsD32SVNJsnTGClMXeCyuzfLTmZv7zea06tTxaxgVstphqJuVu1FfughpMsobhubfj/exec",
  "EXAM_TITLE": "Python Programming Lab Assessment",
  "DURATION_MIN": 60,
  "VIVA_COUNT": 5,
  "SETS": {
    "green": {
      "label": "Set Green",
      "coding": [
        "Student Basic Info: Ask the user for a student's name, age, and GPA. Print each value with its data type, convert age to a whole number, and print the student's age next year.",
        "Simple Math & Remainder: Take two whole numbers and print their addition, subtraction, multiplication, and decimal division results. Take one more whole number and print the whole-number quotient and remainder when divided by 7.",
        "Circle Measurement & Swap: Take a circle's radius as a decimal number and calculate its circumference. Then swap two variables x and y in two different ways.",
        "Pass or Grade Check: Take a test score from 0 to 100 and print a grade letter (A for 80 and above, B for 65–79, C for 50–64, F below 50).",
        "Delivery Fee Discount: Take an order amount and a membership answer (yes or no). Give a discount if the order is at least 1000 and the person is a member, a smaller discount if only one condition is true, or no discount otherwise.",
        "Number Sign & Parity: Take an integer and check if it is positive, negative, or zero; if it is positive, also check whether it is even or odd.",
        "Repeated Reminder & Running Total: Print a reminder message 5 times, and calculate the sum of whole numbers from 1 to 10.",
        "Stop on Zero: Keep asking the user to enter numbers until they enter 0, then print the total of all entered numbers.",
        "Skip Multiples & Filter List: Print numbers from 1 to 15 while skipping multiples of 3. Also, given a list of numbers, collect only the even numbers into a new list.",
        "Reverse Word & Vowel Count: Take a word from the user, print it backwards, count how many vowels are in it (ignoring uppercase or lowercase), and say whether it reads the same forwards and backwards.",
        "List Highest, Lowest & Total: Given a list of daily scores, find the highest score, lowest score, and total score using a loop.",
        "Tuple & Dictionary Lookup: Store 4 item names in a tuple and print how many items it has, the first item, and the last item. Also store 4 subjects and their marks in a dictionary, display all pairs, and look up a subject entered by the user (printing a message if it is not found).",
        "GA Crossover: Given two parent chromosomes as lists and a crossover point, combine parts of both parents to create two child chromosomes and print them.",
        "GA Fitness Score: Given a candidate chromosome and a target pattern of the same length, count how many positions match and print the fitness score.",
        "N-Queen Attack Count: Given a list representing queen positions on a 4x4 board (where index is column and value is row), count how many pairs of queens attack each other by sharing a row or a diagonal, and print the count."
      ],
      "correction": [
        ["Assignment Order", "Store \"Nadia\" in student_name and print it.", "\"Nadia\" = student_name\nprint(student_name)"],
        ["Adding User Input Numbers", "Read two whole numbers from the user and print their sum.", "a = input(\"Enter first number: \")\nb = input(\"Enter second number: \")\nprint(a + b)"],
        ["Condition Comparison", "Check if marks is equal to 50 and print \"Pass\".", "marks = 50\nif marks = 50:\n    print(\"Pass\")"],
        ["Condition Order", "Print \"High\" for score >= 80, \"Medium\" for score >= 50, and \"Low\" otherwise.", "score = 85\nif score >= 50:\n    print(\"Medium\")\nelif score >= 80:\n    print(\"High\")\nelse:\n    print(\"Low\")"],
        ["Loop Progress", "Print numbers from 1 to 4 using a while loop.", "count = 1\nwhile count <= 4:\n    print(count)"],
        ["Skipping in a Loop", "Print numbers from 1 to 5 except 2.", "for i in range(1, 6):\n    if i = 2:\n        continue\n    print(i)"],
        ["Changing a String", "Change the first letter of \"cat\" to \"b\" and print the result.", "pet = \"cat\"\npet[0] = \"b\"\nprint(pet)"],
        ["Changing a Tuple Value", "Update the second value in nums = (4, 8, 12) to 10 and print it.", "nums = (4, 8, 12)\nnums[1] = 10\nprint(nums)"],
        ["Missing Dictionary Key", "Safely look up \"history\" in grades (defaulting to 0 if absent) and print all key-value pairs.", "grades = {\"math\": 90, \"english\": 85}\nprint(grades[\"history\"])\nfor k, v in grades:\n    print(k, v)"],
        ["GA Fitness Index Range", "Count how many elements match at the same index between ch1 = [1, 0, 1] and ch2 = [1, 1, 1].", "ch1 = [1, 0, 1]\nch2 = [1, 1, 1]\nscore = 0\nfor i in range(len(ch1) + 1):\n    if ch1[i] == ch2[i]:\n        score += 1\nprint(score)"]
      ]
    },
    "pink": {
      "label": "Set Pink",
      "coding": [
        "Customer Details: Ask the user for a customer's name, membership years, and monthly fee. Display each value along with its data type, convert membership years into a whole number, and print how many years they will have after 2 more years.",
        "Basic Calculations & Remainder: Take two whole numbers and print their sum, difference, product, and decimal division. Take another whole number and print the whole-number quotient and remainder when divided by 5.",
        "Rectangle Area & Swap: Take the length and width of a rectangle as decimal numbers and calculate its area. Then swap two variables a and b in two different ways.",
        "Ticket Price Tier: Take a visitor's age and print the ticket category (Child under 12, Teen 12–17, Adult 18–59, Senior 60 and above).",
        "Scholarship Check: Take a student's exam score and attendance percentage. Award scholarship if both meet the minimum requirement, partial award if only one meets it, or no award otherwise.",
        "Even & Divisible Check: Take an integer and check if it is even; inside that check, see if it is also divisible by 4.",
        "Repeated Greeting & Even Sum: Print a greeting message 4 times, and calculate the sum of even numbers from 2 to 12.",
        "Stop on Negative: Keep asking the user to enter prices until they enter a negative number, then print the total amount.",
        "Skip Numbers & Filter List: Print numbers from 1 to 20 while skipping multiples of 5. Also, given a list of numbers, collect only numbers greater than 50 into a new list.",
        "Backwards Text & Vowels: Take a string from the user, display it backwards, count how many vowels are in it (ignoring case), and check whether it is a palindrome.",
        "List Smallest, Largest & Sum: Given a list of daily expenses, find the largest expense, smallest expense, and total expense using a loop.",
        "Tuple & Price Dictionary: Store 4 product codes in a tuple and display its length, first code, and last code. Also store 4 products and their prices in a dictionary, print all pairs, and check the price of a product entered by the user (printing a message if not found).",
        "GA Parent Split & Combine: Given two parent lists and a split index, combine the first part of one parent with the second part of the other to form two offspring lists and print them.",
        "GA Ones Counter: Given a binary chromosome list of 0s and 1s, count how many 1s it has using a loop and print the fitness score.",
        "N-Queen Conflict Score: Given a 4-queen board list (where index is column and value is row), count how many queen pairs have row or diagonal conflicts and print the result."
      ],
      "correction": [
        ["Variable Name Rule", "Fix the variable name to store age 20 and print it.", "2nd_age = 20\nprint(2nd_age)"],
        ["Decimal Input Calculation", "Read an item price as a decimal number and print twice its value.", "price = input(\"Enter price: \")\nprint(price * 2)"],
        ["Logical Condition & Colon", "Check if x is greater than 0 and less than 20, then print \"OK\".", "x = 10\nif x > 0 && x < 20\n    print(\"OK\")"],
            catch(e){unsynced=true;setStatus("Not saved — retrying…");}finally{saving=false;}
  }
  async function login(name,id,col,pass){
    if(!Number.isInteger(col)||col<1)throw Error("Column number must be a positive whole number.");
    if(!CONFIG.SCRIPT_URL||CONFIG.SCRIPT_URL.includes("PASTE"))throw Error("The website is not connected to the exam spreadsheet.");
    const r=await api({action:"login",id,name,col,passcode:pass});if(!r.ok)throw Error(r.error||"Login failed.");
    const set=r.set;if(!CONFIG.SETS[set])throw Error("The server returned an invalid exam set.");
    let s=r.state;const fresh=!s||s.v!==VER||!Array.isArray(s.coding)||!Array.isArray(s.correction);
    if(fresh)s={v:VER,coding:CONFIG.SETS[set].coding.map(()=>({answer:""})),correction:CONFIG.SETS[set].correction.map(()=>({answer:""})),viva:{questions:shuffle(CONFIG.VIVA_POOL).slice(0,CONFIG.VIVA_COUNT),answers:[]},submittedAt:null,edited:false};
    while(s.coding.length<CONFIG.SETS[set].coding.length)s.coding.push({answer:""});
    while(s.correction.length<CONFIG.SETS[set].correction.length)s.correction.push({answer:""});
    state=Object.assign(s,{id,name:r.name||name,col:r.col,set,passcode:pass,startTime:r.startTime,offset:r.serverNow-Date.now()});
    codingIndex=0;correctionIndex=0;unsynced=false;timeUpFired=false;persist();
    if(fresh){try{await api({action:"save",id,passcode:pass,state:payloadState()});}catch(e){}}
  }
  function buildFields(){
    const f=[];
    state.coding.forEach((x,i)=>f.push(["Coding Task Q"+(i+1),x.answer||""]));
    state.correction.forEach((x,i)=>f.push(["Code Correction Q"+(i+1),x.answer||""]));
    state.viva.questions.forEach((q,i)=>{f.push(["Viva Q"+(i+1)+" Question",q]);f.push(["Viva Q"+(i+1)+" Answer",state.viva.answers[i]||""]);});
    return f;
  }
  async function submit(){
    if(submitting)return;submitting=true;clearTimeout(saveTimer);
    try{const r=await api({action:"submit",id:state.id,passcode:state.passcode,state:payloadState(),fields:buildFields()});if(!r.ok)throw Error(r.error||"Submit failed");state.submittedAt=r.submittedAt;state.edited=false;unsynced=false;persist();setStatus("Submitted ✓");}
    finally{submitting=false;}
  }
  function tick(){
    if(!state)return;const ms=remainingMs();$("#timer").textContent=ms>0?"⏱ "+fmt(ms):"Time is over";$("#timer").classList.toggle("warn",ms>0&&ms<300000);
    if(ms<=0&&!timeUpFired){timeUpFired=true;if(!state.submittedAt||state.edited)submit().then(()=>{alert("Time is over. Your answers have been submitted.");route();}).catch(()=>{timeUpFired=false;});}
  }
  function route(){
    let p=(location.hash||"").slice(1);if(!PAGES.includes(p))p="menu";if(!state)p="login";else if(p==="login")p="menu";
    if(location.hash!=="#"+p){location.replace("#"+p);return;}
    PAGES.forEach(x=>$("#page-"+x).hidden=x!==p);
    if(!state){$("#topbar").hidden=true;document.body.className="neutral";}
    else{
      $("#topbar").hidden=false;document.body.className=state.set;
      $("#who-name").textContent=state.name;$("#who-id").textContent=state.id;$("#who-set").textContent=S().label;
      if(!sessionStarted){sessionStarted=true;setInterval(tick,1000);setInterval(sync,10000);window.addEventListener("beforeunload",()=>{if(unsynced)sync();});}
      tick();
    }
    if(p==="menu")renderMenu();if(p==="coding")renderQuestion("coding",codingIndex);if(p==="correction")renderQuestion("correction",correctionIndex);if(p==="knowledge")renderViva();
    window.scrollTo(0,0);
  }
  function renderMenu(){
    $("#codingInfo").textContent=state.coding.filter(x=>x.answer.trim()).length+" of 15 answered";
    $("#correctionInfo").textContent=state.correction.filter(x=>x.answer.trim()).length+" of 10 answered";
    $("#knowledgeInfo").textContent=state.viva.answers.length+" of "+state.viva.questions.length+" answered";
    $("#submitBtn").disabled=locked()||!!(state.submittedAt&&!state.edited);
    $("#msg").textContent=state.submittedAt?(state.edited?"Answers changed since submission. Submit again to update.":"Submitted successfully."):"";
  }
  function chips(host,arr,index,kind){
    host.innerHTML="";arr.forEach((q,i)=>{const b=el("button","chip"+(i===index?" active":"")+(q.answer.trim()?" done":""),String(i+1));b.type="button";b.onclick=()=>renderQuestion(kind,i);host.append(b);});
  }
  function renderQuestion(kind,index){
    const isCode=kind==="coding",list=S()[kind],answers=state[kind],host=$(isCode?"#codingQ":"#correctionQ");
    if(isCode)codingIndex=index;else correctionIndex=index;
    chips($(isCode?"#codingChips":"#correctionChips"),answers,index,kind);host.innerHTML="";
    const q=list[index];host.append(el("div","qtitle",(isCode?"Coding Task ":"Code Correction ")+(index+1)+" of "+list.length));
    if(isCode){host.append(el("p","qtext",q));}
    else{
      host.append(el("h3","correction-title",q[0]));host.append(el("p","qtext",q[1]));
      host.append(el("label","","Defective code supplied:"));host.append(el("pre","defect-code",q[2]));
    }
    host.append(el("label","","Your Python answer:"));
    const ta=el("textarea","answer-editor");ta.value=answers[index].answer||"";ta.placeholder="Write your Python code / corrected code here…";ta.spellcheck=false;ta.readOnly=!!locked();
    ta.addEventListener("input",()=>{answers[index].answer=ta.value;change();const c=$(isCode?"#codingChips":"#correctionChips").children[index];if(c)c.classList.toggle("done",!!ta.value.trim());});
    ta.addEventListener("keydown",ev=>{if(ev.key==="Tab"){ev.preventDefault();const a=ta.selectionStart,b=ta.selectionEnd;ta.setRangeText("    ",a,b,"end");ta.dispatchEvent(new Event("input"));}});
    host.append(ta);
    const nav=el("div","navrow"),prev=el("button","ghost","‹ Previous"),next=el("button","",index===list.length-1?"Finish section":"Next ›");
    prev.type=next.type="button";prev.disabled=index===0;prev.onclick=()=>renderQuestion(kind,index-1);next.onclick=()=>index<list.length-1?renderQuestion(kind,index+1):(location.hash="#menu");nav.append(prev,next);host.append(nav);
  }
  function renderViva(){
    const v=state.viva,chat=$("#knowledgeChat");chat.innerHTML="";
    v.questions.forEach((q,i)=>{if(i>v.answers.length)return;chat.append(el("div","bubble bot","Question "+(i+1)+" of "+v.questions.length+":\n"+q));if(i<v.answers.length)chat.append(el("div","bubble me",v.answers[i]));});
    const done=v.answers.length>=v.questions.length;$("#knowledgeComposer").style.display=done||locked()?"none":"flex";
    if(done)chat.append(el("div","bubble bot","You have completed the viva questions. Return to the menu and submit your exam."));
    chat.scrollTop=chat.scrollHeight;
  }
  function sendViva(){if(locked())return;const input=$("#knowledgeInput"),v=input.value.trim();if(!v)return;state.viva.answers.push(v);input.value="";change();renderViva();input.focus();}
  $("#title").textContent=CONFIG.EXAM_TITLE;document.title=CONFIG.EXAM_TITLE;
  $("#loginForm").addEventListener("submit",async ev=>{
    ev.preventDefault();const b=$("#loginBtn"),err=$("#loginErr");b.disabled=true;b.textContent="Checking…";err.textContent="";
    try{await login($("#name").value.trim(),$("#sid").value.trim(),Number($("#col").value),$("#pass").value.trim());$("#pass").value="";location.hash="#menu";route();}
    catch(e){err.textContent=e.message;}finally{b.disabled=false;b.textContent="Start Exam";}
  });
  $("#submitBtn").addEventListener("click",async ev=>{
    if(!confirm("Submit your exam paper now? You can edit and resubmit only if the exam time remains."))return;
    const b=ev.currentTarget;b.disabled=true;b.textContent="Submitting…";
    try{await submit();renderMenu();}catch(e){alert("Could not submit: "+e.message);}
    b.textContent="Submit Exam Paper";b.disabled=locked()||!!(state.submittedAt&&!state.edited);
  });
  $("#exitBtn").addEventListener("click",()=>{if(!confirm("Log out on this device? You can log in again later and continue."))return;state=null;try{localStorage.removeItem(KEY);}catch(e){}$("#loginForm").reset();location.hash="#login";route();});
  $("#knowledgeSend").addEventListener("click",sendViva);
  $("#knowledgeInput").addEventListener("keydown",ev=>{if(ev.key==="Enter"&&!ev.shiftKey){ev.preventDefault();sendViva();}});
  window.addEventListener("hashchange",route);
  // Server-side progress is the source of truth; students must log in to load it.
  try{localStorage.removeItem(KEY);}catch(e){}
  route();
})();
