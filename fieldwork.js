"use strict";
missions.splice(missions.length-1,0,
{title:"Read a script result",section:"Evidence review",learn:"Nmap’s scripting engine (NSE) can add extra observations to a report. For example, an HTTP title check reads the title returned by a web page. A script’s result has a narrower meaning than a full application health check.",instrument:"read",labels:["Page reply","Script report"],sheets:[
["Saved script output","Staff desk · weather-web · 09:45 UTC\n443/tcp open https\n|_http-title: Echo Ridge Bulletin\nChecked path: /"],
["Owner note","The homepage is /. Staff use /forecast for the daily forecast.\nA title is text in a page. It can be present even if some data is missing.\nThe saved check only requested the homepage."]],qs:[
enter("Which script name appears before the title in the saved output?","http-title","Read the text between |_ and the colon.","http-title reported a page title from the homepage.","Page fetched|Title read|Result attached"),
choice("What title did the server supply?",["HTTPS","Echo Ridge Bulletin","Daily forecast verified"],1,"Use the script output line.","Echo Ridge Bulletin is the returned text.","Read reply|Extract title|Store text"),
pair("Pick the two observations supported by this record.",["443/tcp was open","Every forecast value is correct","A title was read from /"],[0,2],"Check the port row and path under it.","The port row and homepage title are direct evidence.","Port result|Title result|Record both"),
choice("What would you ask before reporting the forecast page healthy?",["Whether the rack has a label","Whether the title sounds reassuring","Whether /forecast returned the expected current data"],2,"Compare the checked path and the page staff use.","A check of /forecast directly addresses the staff workflow.","Checked path|User path|Identify gap")]},
{title:"When a result is uncertain",section:"Evidence review",learn:"Some less common TCP checks, called FIN, NULL and Xmas, can return open|filtered. Different operating systems can react differently. A label with a vertical bar keeps two possibilities in view. The analyst should say exactly which check produced it.",instrument:"gates",labels:["Saved observation","Case notes"],sheets:[
["Historical record","08:45 UTC · archived FIN check from staff desk\n8080/tcp   open|filtered   http-proxy\nReason recorded: no response.\nService owner had scheduled maintenance from 08:40 to 08:55."],
["Later record","09:20 UTC · TCP connect from staff desk\n8080/tcp   open    http-proxy\nApplication: connection accepted.\nPort and host match the earlier record; the time and method differ."]],qs:[
choice("What does the bar in open|filtered mean for this record?",["Two possible states remain","Both states were proved separately","The observer made two successful connections"],0,"Read it as the word ‘or’.","The earlier observation could not distinguish between the two states.","Early check|No reply|Two possibilities"),
enter("Which port do both records describe?","8080","Look at the number beside /tcp.","Comparing a common port helps align the two observations.","Earlier row|Later row|Align port"),
pair("Which two conditions changed between the observations?",["Destination port","Check method","Time of day"],[1,2],"Compare the headings above the port rows.","The first report used a FIN check and the later one used TCP connect after maintenance.","Compare time|Compare method|Keep context"),
choice("Does the later result settle the listener’s state at 08:45?",["Yes, a later result describes the entire day","No, it establishes what the later check saw","Yes, the port number stayed the same"],1,"A service can change during maintenance.","Keep both results with their timestamps. The early uncertainty remains.","Early uncertainty|Maintenance|Later evidence")]}
);
// The console reads only these locally supplied records. Port arrays are intentionally bounded.
const hosts={"Weather web":"192.0.2.10","Name desk":"192.0.2.53"};
const methods={"Discovery":"-sn","TCP connect":"-sT","TCP SYN":"-sS","UDP":"-sU","Service detail":"-sV"};
const portSets=["443","80","22","22,80,443","53","53,123,999","8080"];
// Five selectors define one observation. The answer to the field question comes from its output.
const tickets=[
 ["Locate the approved website host.","Weather web","Discovery","—","Staff","Morning","Which IP is on the report?","192.0.2.10"],
 ["Inspect the secure web port from the staff desk.","Weather web","TCP connect","443","Staff","Morning","What service label is printed?","https"],
 ["Check only the ordinary web port (80) with TCP connect.","Weather web","TCP connect","80","Staff","Morning","Which state appears in that row?","filtered"],
 ["Check whether the name desk answers discovery.","Name desk","Discovery","—","Staff","Morning","How many hosts are up in this single-host check?","1"],
 ["Use TCP connect for the staff website’s secure port.","Weather web","TCP connect","443","Staff","Morning","What result is in the STATE column?","open"],
 ["Inspect the same web port using the TCP SYN method.","Weather web","TCP SYN","443","Staff","Morning","Which accepting reply appears under Evidence?","SYN/ACK"],
 ["Compare ports 22, 80 and 443 on the website host.","Weather web","TCP SYN","22,80,443","Staff","Morning","Enter the port reported as closed.","22"],
 ["Compare the three recorded UDP services on the name desk.","Name desk","UDP","53,123,999","Staff","Morning","Enter the ambiguous state for 123 exactly as printed.","open|filtered"],
 ["Read the product detail from the bulletin on port 8080.","Weather web","Service detail","8080","Staff","Morning","Which release number does the product report?","2.4"],
 ["Read the guest desk’s TCP connect view of the secure web port.","Weather web","TCP connect","443","Guest","Morning","Which state does the guest see?","filtered"],
 ["Read the staff TCP connect observation of port 22 during maintenance.","Weather web","TCP connect","22","Staff","Maintenance","Which state appears during the approved window?","open"],
 ["Read the saved service-detail record for HTTPS on the staff website.","Weather web","Service detail","443","Staff","Morning","Which path was used by the attached title check?","/"],
 ["Inspect the archived later TCP connect observation on port 8080.","Weather web","TCP connect","8080","Staff","After maintenance","What state did the later connection establish?","open"],
 ["Recheck staff connectivity to the secure web port at the complaint snapshot.","Weather web","TCP connect","443","Staff","Complaint","What HTTP status did the separate page check record?","503"]
];
function readConsole(v){
 const [host,method,set,desk,snapshot]=v,ip=hosts[host];
 const cmd=["nmap",methods[method],...(method==="Discovery"?[]:["-p",set]),ip].join(" ");
 const lines=["$ "+cmd,"# "+desk+" desk  /  "+snapshot+" snapshot","Nmap scan report for "+ip];
 if(method==="Discovery"){lines.push("Host is up.","Nmap done: 1 IP address (1 host up)");return lines.join("\n");}
 const udp=method==="UDP",service={"22":"ssh","80":"http","443":"https","53":"domain","123":"ntp","999":"unknown","8080":"http-proxy"};
 lines.push("PORT        STATE           SERVICE");
 for(const p of set.split(",")){
  let state="unrecorded",detail="";
  if(host==="Name desk" && udp && desk==="Staff" && snapshot==="Morning")state=({"53":"open","123":"open|filtered","999":"closed"})[p]||state;
  if(host==="Weather web"&&!udp&&desk==="Staff"){
   if(snapshot==="Morning")state=({"22":"closed","80":"filtered","443":"open","8080":"open"})[p]||state;
   if(snapshot==="Maintenance"&&["22","443"].includes(p))state="open";
   if(snapshot==="After maintenance"&&p==="8080")state="open";
   if(snapshot==="Complaint"&&p==="443")state="open";
  }
  if(host==="Weather web"&&!udp&&desk==="Guest"&&snapshot==="Morning"&&p==="443")state="filtered";
  if(method==="Service detail"&&p==="8080"&&state==="open")detail="http  RidgeBoard httpd 2.4";
  lines.push((p+"/"+(udp?"udp":"tcp")).padEnd(12)+state.padEnd(16)+(detail||(state==="unrecorded"?"—":service[p])));
  if(p==="443"&&state==="open"&&method==="TCP SYN")lines.push("  Evidence: SYN/ACK received");
  if(p==="443"&&state==="open"&&method==="Service detail")lines.push("  Attached owner evidence: http-title at /","  Echo Ridge Bulletin");
  if(p==="443"&&state==="open"&&snapshot==="Complaint")lines.push("  Separate page check: GET /forecast -> HTTP 503");
 }
 if(lines.some(line=>line.includes("unrecorded")))lines.push("# unrecorded = no fixture for this combination");
 return lines.join("\n");
}
