import { useEffect, useMemo, useState } from 'react'
import { Search, Plus, ClipboardList, BriefcaseBusiness, MapPinned, Users, Gavel, BookOpen, FolderLock, CalendarClock, ListChecks, ShieldCheck, FileText, Check, X, ExternalLink, Settings, UserRound, Scale } from 'lucide-react'
import { loadStationDirectory, parseStationDirectoryCsv, saveStationDirectory, STATION_DIRECTORY_EVENT } from './stationDirectory'

type RecordItem = { id:string; type:string; subject:string; station:string; status:string; details:string }
const modules = [
  {name:'Complaints & FIR', icon:ClipboardList, description:'Complaint intake, acknowledgement and status workflow.'},
  {name:'Case & investigation', icon:BriefcaseBusiness, description:'Investigation milestones and case follow-up checklist.'},
  {name:'Station registers', icon:FileText, description:'Common station register index and daily entries.'},
  {name:'Beat & patrol', icon:MapPinned, description:'Beat plans, patrol rounds and handover notes.'},
  {name:'Personnel & duty', icon:Users, description:'Duty rosters, attendance notes and leave requests.'},
  {name:'Courts & compliance', icon:Gavel, description:'Court dates, summons, warrants and statutory deadlines.'},
  {name:'Law & case-law library', icon:Scale, description:'Reference index of criminal laws and official PDF links.'},
  {name:'Topic PDF Library', icon:BookOpen, description:'Browse topic-based documents available in the old repository.'},
  {name:'Document vault', icon:FolderLock, description:'Demo document index; no file storage is connected.'},
  {name:'Leave management', icon:CalendarClock, description:'Illustrative leave request tracking.'},
  {name:'Tasks & deadlines', icon:ListChecks, description:'Action items and follow-up dates.'},
  {name:'Security & access', icon:ShieldCheck, description:'Role, station-scoped access and session-security checklist.'},
  {name:'User management', icon:UserRound, description:'Demo-only account administration layout; no accounts are changed.'},
  {name:'Admin & audit', icon:Settings, description:'Administrative review, notices and audit checklist.'},
]
const seed:RecordItem[] = [
 {id:'CMP-DEMO-104',type:'Complaints & FIR',subject:'Public assistance request',station:'Naupada Police Station',status:'Received',details:'Synthetic demonstration record; no citizen details.'},
 {id:'CMP-DEMO-103',type:'Complaints & FIR',subject:'Neighbourhood noise complaint',station:'Kalwa Police Station',status:'Under inquiry',details:'Sample workflow only; verify facts before any real action.'},
 {id:'CASE-DEMO-021',type:'Case & investigation',subject:'Evidence checklist review',station:'Thane Nagar Police Station',status:'Investigation',details:'Illustrative checklist milestone.'},
 {id:'REG-DEMO-016',type:'Station registers',subject:'Daily station diary review',station:'Vartak Nagar Police Station',status:'Closed',details:'Sample register review.'},
 {id:'PAT-DEMO-009',type:'Beat & patrol',subject:'Night patrol handover',station:'Naupada Police Station',status:'Received',details:'Illustrative patrol handover.'},
 {id:'CRT-DEMO-006',type:'Courts & compliance',subject:'Hearing date verification',station:'Thane Nagar Police Station',status:'Under inquiry',details:'Check actual court records in authorised systems.'},
]
const laws = [
 ['Bharatiya Nyaya Sanhita, 2023 (BNS)','Substantive criminal law reference'],
 ['Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)','Criminal procedure reference'],
 ['Bharatiya Sakshya Adhiniyam, 2023 (BSA)','Evidence and electronic records reference'],
 ['Information Technology Act, 2000','Special legislation reference'],
 ['Maharashtra Police Act, 1951','Maharashtra state legislation reference'],
 ['POCSO Act, 2012','Special protections and procedure reference'],
 ['NDPS Act, 1985','Special legislation reference'],
]
const statusOptions=['Received','Under inquiry','Investigation','Closed']
const repositoryPdfs=[
 {name:'Bharatiya Nyaya Sanhita, 2023 (BNS)',topic:'Criminal law',file:'Bharatiya%20Nyaya%20Sanhita%2C%202023%20(BNS).pdf'},
 {name:'Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS)',topic:'Criminal procedure',file:'Bharatiya%20Nagarik%20Suraksha%20Sanhita%2C%202023%20(BNSS).pdf'},
 {name:'Bharatiya Sakshya Adhiniyam, 2023 (BSA)',topic:'Evidence law',file:'Bharatiya%20Sakshya%20Adhiniyam%2C%202023%20(BSA).pdf'},
 {name:'Information Technology Act, 2000',topic:'Cyber law',file:'Information%20Technology%20Act%2C%202000.pdf'},
 {name:'Maharashtra Police Act, 1951',topic:'State law',file:'Maharashtra%20Police%20Act%2C%201951.pdf'},
 {name:'Protection of Children from Sexual Offences Act, 2012',topic:'Special law',file:'Protection%20of%20Children%20from%20Sexual%20Offences%20AcT.pdf'},
 {name:'Narcotic Drugs and Psychotropic Substances Act',topic:'Special law',file:'Narcotic%20Drugs%20and%20Psychotropic%20Substances%20AcT.pdf'}
].map(x=>({...x,url:'https://github.com/Sairaj059109/thane-city-police-portal/blob/main/public/laws/'+x.file}))
export default function LegacyOperations({initialModule}:{initialModule?:string}){
 const [selected,setSelected]=useState(initialModule || 'Complaints & FIR')
 const [records,setRecords]=useState(seed)
 const [query,setQuery]=useState('')
 const [notice,setNotice]=useState('')
 const [showForm,setShowForm]=useState(false)
 const [subject,setSubject]=useState('')
 const [directory,setDirectory]=useState(loadStationDirectory)
 const [zone,setZone]=useState('Demo directory — unverified')
 const [station,setStation]=useState('Naupada Police Station')
 useEffect(()=>{const refresh=()=>setDirectory(loadStationDirectory());window.addEventListener(STATION_DIRECTORY_EVENT,refresh);return()=>window.removeEventListener(STATION_DIRECTORY_EVENT,refresh)},[])
 const [recordType,setRecordType]=useState('Complaint')
 const [details,setDetails]=useState('')
 const [statusFilter,setStatusFilter]=useState('All')
 const [selectedLaw,setSelectedLaw]=useState('')
 const filtered=useMemo(()=>records.filter(r=>(selected==='Overview'||r.type===selected)&&[r.id,r.subject,r.station,r.status,r.details].join(' ').toLowerCase().includes(query.toLowerCase())&&(statusFilter==='All'||r.status===statusFilter)),[records,selected,query,statusFilter])
 const counts=statusOptions.map(s=>({status:s,count:records.filter(r=>r.status===s).length}))
 const save=()=>{if(!subject.trim()){setNotice('Enter a subject before saving.');return}setRecords([{id:'DEMO-'+String(Date.now()).slice(-6),type:selected==='Overview'?'Complaints & FIR':selected,subject:subject.trim(),station,status:'Received',details:recordType+' · '+(details.trim()||'No additional demo notes.')},...records]);setSubject('');setDetails('');setShowForm(false);setNotice('Sample record added in this browser session only.')}
 return <div className="legacy-suite">
  <section className="panel"><div className="panel-head"><div><span className="eyebrow">PORTAL MODULES · DEMO MODE</span><h2>Operations suite</h2><p>Expanded from the earlier Thane City Police Portal feature plan. All records below are synthetic and temporary.</p></div></div>
   {!initialModule&&<div className="legacy-module-grid">{modules.map(m=>{const I=m.icon;return <button key={m.name} className={'quick '+(selected===m.name?'selected':'')} onClick={()=>{setSelected(m.name);setSelectedLaw('');setNotice('')}}><span><I size={18}/></span><b>{m.name}</b></button>})}</div>}
  </section>
  {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')} aria-label="Dismiss"><X size={15}/></button></div>}
  {selected==='Law & case-law library'?<section className="panel"><div className="panel-head"><div><h2>Law & case-law library index</h2><p>Reference index copied from the old portal catalogue. Open the corresponding public repository PDF and verify current official text.</p></div></div>{repositoryPdfs.map(p=><div className="file-row" key={p.name}><BookOpen size={19}/><span><b>{p.name}</b><small>{p.topic}</small></span><a href={p.url} target="_blank" rel="noreferrer" aria-label={'Open '+p.name}><ExternalLink size={15}/></a></div>)}{selectedLaw&&<div className="banner"><BookOpen size={20}/><div><b>{selectedLaw}</b><p>Open the current official publication and verify amendments, commencement and applicable departmental directions before use. No document is embedded in this prototype.</p></div></div>}</section>
  :selected==='Security & access'?<section className="panel"><div className="panel-head"><div><h2>Security, access & audit design</h2><p>Planning checklist only; no authentication or permissions are provided by this demo module.</p></div></div>{['Approved-user sign-in and profile approval','Role-based access for Admin, CP/DCP/ACP and station officers','Station-scoped access to records and files','Auditable create, update and delete actions','15-minute inactivity timeout and 8-hour maximum session','Preview-before-publish for administrative notices'].map(x=><div className="detail" key={x}><span>{x}</span><b>Planned</b></div>)}<p className="warning">Do not enter real operational, personal, investigation or confidential information. These controls are not active security features.</p></section>
  :selected==='Topic PDF Library'?<section className="panel"><div className="panel-head"><div><h2>Topic PDF Library</h2><p>Reference PDFs committed to the old portal repository. Search the list and open the source document.</p></div></div><div className="legacy-filters"><label className="search"><Search size={15}/><input placeholder="Search topic or PDF name…" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>{repositoryPdfs.filter(p=>(p.name+' '+p.topic).toLowerCase().includes(query.toLowerCase())).map(p=><div className="file-row" key={p.name}><FileText size={19}/><span><b>{p.name}</b><small>{p.topic}</small></span><a href={p.url} target="_blank" rel="noreferrer" aria-label={'Open '+p.name}><ExternalLink size={15}/></a></div>)}<p className="warning">Topic PDFs uploaded into the old portal's private Supabase Storage are not stored in its GitHub repository. They are not copied or exposed here; the old project's database/storage export is needed to migrate those files.</p></section>
  :selected==='User management'?<section className="panel"><div className="panel-head"><div><h2>User management</h2><p>Layout reference only. This demo cannot create, approve, disable or reset accounts.</p></div></div><div className="table-wrap"><table><thead><tr><th>DEMO USER</th><th>ROLE</th><th>STATION SCOPE</th><th>ACCOUNT STATUS</th></tr></thead><tbody>{[['Demo Station Officer','Officer','Demo directory — unverified','Sample only'],['Demo Admin','Admin','All demo modules','Sample only'],['Demo Court Liaison','Officer','Demo directory — unverified','Sample only']].map(r=><tr key={r[0]}>{r.map(v=><td key={v}>{v}</td>)}</tr>)}</tbody></table></div><p className="warning">No real officer profiles, email addresses, credentials or approval states have been copied.</p></section>
  :selected==='Admin & audit'?<section className="panel"><div className="panel-head"><div><h2>Admin & audit</h2><p>Administrative workspace design carried over as a non-connected checklist.</p></div></div><div className="panel-note"><b>Import the exact station directory</b><p>Export the old portal's <code>police_stations</code> table as CSV with columns <code>name</code> and <code>zone</code> (or <code>station</code> and <code>zone</code>). Importing replaces the unverified demo directory in this browser only; it does not alter the old portal or any database.</p><label className="field">Station directory CSV<input type="file" accept=".csv,text/csv" onChange={async e=>{const input=e.currentTarget;const file=input.files?.[0];if(!file)return;try{const parsed=parseStationDirectoryCsv(await file.text());saveStationDirectory(parsed);setDirectory(parsed);setZone(parsed[0].zone);setStation(parsed[0].stations[0]||'');setNotice('Station directory imported in this browser. '+parsed.reduce((n,g)=>n+g.stations.length,0)+' stations across '+parsed.length+' zones.');}catch(err){setNotice(err instanceof Error?err.message:'CSV import failed.');}finally{input.value='';}}}/></label></div>{['Review administrative notices before publishing','Record module changes and authorised operator','Review station-scoped access and deletion permissions','Check backups and recovery readiness','Review session timeout policy: 15 minutes idle / 8 hours maximum','Inspect account approval and role changes','Record release/version and deployment outcome'].map((x,i)=><div className="detail" key={x}><span>{x}</span><b>{i===4?'Required policy':'Review required'}</b></div>)}<p className="warning">This checklist does not enforce security controls or write an audit log.</p></section>
  :selected==='Document vault'?<section className="panel"><div className="panel-head"><div><h2>Document vault index</h2><p>Designed for future authorised PDF/Excel storage integration.</p></div></div>{['Station files','Topic PDF library','Orders and circulars','Court documents','Training material'].map(x=><div className="detail" key={x}><span>{x}</span><b>Storage not connected</b></div>)}<p className="panel-note">No upload is stored or transmitted by this prototype.</p></section>
  :selected==='Personnel & duty'||selected==='Leave management'?<section className="panel"><div className="panel-head"><div><h2>{selected}</h2><p>Illustrative roster and leave workflow categories.</p></div></div>{['Duty roster and shift handover','Attendance / availability note','Leave application and supervisor review','Training and deployment schedule'].map((x,i)=><div className="detail" key={x}><span>{x}</span><b>{i===2?'Pending demo review':'Template only'}</b></div>)}</section>
  :selected==='Tasks & deadlines'?<section className="panel"><div className="panel-head"><div><h2>Tasks & deadlines</h2><p>Example follow-up list.</p></div></div>{[['Verify complaint status','Station officer','Today'],['Review court calendar','Court liaison','Next working day'],['Check pending correspondence','Branch clerk','This week']].map(r=><div className="detail" key={r[0]}><span><b>{r[0]}</b><small>{r[1]}</small></span><b>{r[2]}</b></div>)}</section>
  :<section className="panel"><div className="panel-head"><div><h2>{selected==='Overview'?'Complaints, cases & operational records':selected}</h2><p>Track workflow stages using sample entries. Changes stay in page memory and are not official records. The original zone/station rows live in the old portal's Supabase database and are not present in the GitHub source files.</p></div><button className="primary" onClick={()=>setShowForm(!showForm)}><Plus size={16}/> Add demo record</button></div>
   {showForm&&<div className="legacy-form"><label className="field">Record type<select value={recordType} onChange={e=>setRecordType(e.target.value)}>{['Complaint','FIR','Zero FIR','NC complaint','Case diary','Panchanama','Seizure memo','Witness statement','Station diary','NC register','Arrest register','Muddemal register','Beat patrol','Nakabandi','Night round','Patrol incident','Duty assignment','Leave note','Attendance note','Court date','Charge-sheet deadline','Summons','Warrant'].map(t=><option key={t}>{t}</option>)}</select></label><label className="field">Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Brief subject"/></label><label className="field">Zone<select value={zone} onChange={e=>{setZone(e.target.value);setStation('')}}>{directory.map(z=><option key={z.zone}>{z.zone}</option>)}</select></label><label className="field">Police station<select value={station} onChange={e=>setStation(e.target.value)} required><option value="">Select police station</option>{(directory.find(z=>z.zone===zone)?.stations||[]).map(s=><option key={s}>{s}</option>)}</select></label><label className="field">Notes<textarea rows={2} value={details} onChange={e=>setDetails(e.target.value)} placeholder="Synthetic demo notes only"/></label><div className="modal-actions"><button className="secondary" onClick={()=>setShowForm(false)}>Cancel</button><button className="primary" onClick={save}><Check size={15}/> Save demo record</button></div></div>}
   <div className="legacy-filters"><label className="search"><Search size={15}/><input placeholder="Search records…" value={query} onChange={e=>setQuery(e.target.value)}/></label><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All</option>{statusOptions.map(s=><option key={s}>{s}</option>)}</select></div>
   <div className="summary">{counts.map(x=><div key={x.status}><small>{x.status}</small><b>{x.count}</b></div>)}</div>
   <div className="table-wrap"><table><thead><tr><th>REFERENCE</th><th>SUBJECT / DETAILS</th><th>STATION</th><th>STATUS</th><th>UPDATE</th></tr></thead><tbody>{filtered.map(r=><tr key={r.id}><td className="mono">{r.id}</td><td><b>{r.subject}</b><small>{r.details}</small></td><td>{r.station}</td><td><span className={'status '+(r.status==='Closed'?'':r.status==='Received'?'review':'draft')}>{r.status}</span></td><td><select aria-label={'Update status for '+r.id} value={r.status} onChange={e=>setRecords(old=>old.map(x=>x.id===r.id?{...x,status:e.target.value}:x))}>{statusOptions.map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>
   {!filtered.length&&<p className="empty">No matching demo records.</p>}
  </section>}
  <div className="banner"><ShieldCheck size={22}/><div><b>Safe prototype boundary</b><p>This clones feature ideas, not private data or credentials. Supabase, live police databases, official PDFs, identity systems and external AI remain disconnected.</p></div><span>DEMO ONLY</span></div>
 </div>
}
