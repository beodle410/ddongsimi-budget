 import { useState } from "react";
const INITIAL_FIXED = [
{ id: 1, group: "구독", name: "Apple", amount: 3300, cycle: "월", account: "신용카드" }, { id: 2, group: "구독", name: "카카오서랍", amount: 6900, cycle: "월", account: "신용카드" { id: 3, group: "구독", name: "챗GPT", amount: 29000, cycle: "월", account: "신용카드" }, { id: 4, group: "구독", name: "넷플릭스", amount: 0, cycle: "월", account: "신용카드", not { id: 5, group: "구독", name: "유튜브 프리미엄", amount: 0, cycle: "월", account: "신용카드" { id: 6, group: "구독", name: "팡 스포츠패스", amount: 0, cycle: "월", account: "신용카드" } { id: 7, group: "주거", name: "아파트 관리비", amount: 0, cycle: "월", account: "직접납부" } { id: 8, group: "주거", name: "SK 브로드 (인터넷)", amount: 0, cycle: "월", account: "자동 { id: 9, group: "주거", name: "전기세", amount: 0, cycle: "월", account: "청블카 802호" }, { id: 10, group: "통신", name: "핸드폰", amount: 0, cycle: "월", account: "자동이체" },
{ id: 11, group: "보험/저축", name: "보험", amount: 0, cycle: "월", account: "가족 통장" } { id: 12, group: "보험/저축", name: "청약", amount: 0, cycle: "월", account: "자동이체" }, { id: 13, group: "보험/저축", name: "신용대출 이자", amount: 0, cycle: "월", account: "자동 { id: 14, group: "기부", name: "세이브더칠드런", amount: 0, cycle: "월", account: "자동이체"
];
const INITIAL_ACCOUNTS = [
{ id: "hana", name: "하나 월급통장", balance: 1500000, color: "#22c55e", icon: " " }, {id:"kb",name:"KB카드",balance:0,color:"#3b82f6",icon:" "}, {id:"kbank",name:"케이뱅크",balance:0,color:"#8b5cf6",icon:" "}, {id:"toss",name:"토스",balance:0,color:"#4ade80",icon:" "},
{ id: "laka", name: "라카 (7466)", balance: 0, color: "#f59e0b", icon: " " },
{ id: "family", name: "가족 통장", balance: 0, color: "#ec4899", icon: " " },
];
const GROUP_COLORS = {
"구독": "#a78bfa", "주거": "#60a5fa", "통신": "#34d399", "보험/저축": "#fbbf24", "기부": "#f472b6",
};
function fmt(n) {
if (!n && n !== 0) return "—";
return Number(n).toLocaleString("ko-KR") + "원";
}
const inputStyle = {
  width: "100%", padding: "11px 14px", borderRadius: 10,
  border: "1px solid #ffffff20", background: "#ffffff08",
  color: "#f0ede8", fontSize: 14, marginBottom: 8,
  boxSizing: "border-box", fontFamily: "inherit", outline: "none", display: "block"
};
      },
e: "확인 },
,
,
이체" },
,
이체", n },
필
o
 const btnStyle = {
  padding: "8px 16px", borderRadius: 8, border: "none",
  fontSize: 13, cursor: "pointer", fontFamily: "inherit"
};
export default function App() {
  const [tab, setTab] = useState("overview");
  const [fixedItems, setFixedItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("fixedItems")) || INITIAL_FIXED; } ca
  });
  const [accounts, setAccounts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("accounts")) || INITIAL_ACCOUNTS; } c
  });
  const [memos, setMemos] = useState(() => {
try { return JSON.parse(localStorage.getItem("memos")) || { "폐인 계": "", "똥뗀모찌": });
const [editingFixed, setEditingFixed] = useState(null);
const [editingAccount, setEditingAccount] = useState(null);
const [showAddFixed, setShowAddFixed] = useState(false);
const [newFixed, setNewFixed] = useState({ group: "구독", name: "", amount: "", cycle
  function saveFixed(id, field, value) {
    const updated = fixedItems.map(item => item.id === id ? { ...item, [field]: field
    setFixedItems(updated);
    localStorage.setItem("fixedItems", JSON.stringify(updated));
}
  function saveAccountBalance(id, value) {
    const updated = accounts.map(a => a.id === id ? { ...a, balance: Number(value) } :
    setAccounts(updated);
    localStorage.setItem("accounts", JSON.stringify(updated));
}
  function saveMemo(key, value) {
    const updated = { ...memos, [key]: value };
    setMemos(updated);
    localStorage.setItem("memos", JSON.stringify(updated));
}
function addFixed() {
if (!newFixed.name) return;
const updated = [...fixedItems, { ...newFixed, id: Date.now(), amount: Number(newF setFixedItems(updated);
localStorage.setItem("fixedItems", JSON.stringify(updated));
setNewFixed({ group: "구독", name: "", amount: "", cycle: "월", account: "", note: " setShowAddFixed(false);
tch { r
atch {
"", "
: "월", === "am
a);
ixed.am
" });
골

 }
function deleteFixed(id) {
  const updated = fixedItems.filter(i => i.id !== id);
  setFixedItems(updated);
  localStorage.setItem("fixedItems", JSON.stringify(updated));
}
const totalFixed = fixedItems.reduce((s, i) => s + (Number(i.amount) || 0), 0);
const totalBalance = accounts.reduce((s, a) => s + (Number(a.balance) || 0), 0);
const groups = [...new Set(fixedItems.map(i => i.group))];
return (
  <div style={{ minHeight: "100vh", background: "#0d0d14", fontFamily: "'Apple SD Go
    <div style={{ background: "linear-gradient(160deg, #1e1b4b 0%, #312e81 50%, #1e1
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
<p style={{ color: "#a5b4fc", fontSize: 11, letterSpacing: 4, margin: "0 0 2 <h1 style={{ fontSize: 30, fontWeight: 800, margin: "0 0 4px", color: "#fff" <p style={{ color: "#818cf8", fontSize: 13, margin: 0 }}>총 잔액 <span style={
      </div>
    </div>
    <div style={{ background: "#12121a", borderBottom: "1px solid #ffffff10", positi
      <div style={{ maxWidth: 520, margin: "0 auto", display: "flex" }}>
{[["overview","한눈에"], ["fixed","고정지출"], ["accounts","통장관리"]].map(([key, <button key={key} onClick={() => setTab(key)} style={{
            flex: 1, padding: "14px 8px", border: "none", background: "none",
            color: tab === key ? "#a5b4fc" : "#606080", fontSize: 14, fontWeight: ta
            cursor: "pointer", borderBottom: tab === key ? "2px solid #6366f1" : "2p
            transition: "all 0.2s", fontFamily: "inherit"
          }}>{label}</button>
        ))}
      </div>
    </div>
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "20px 16px 100px" }}>
      {tab === "overview" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, ma
            <div style={{ background: "#1e1b4b", borderRadius: 16, padding: "18px",
              <p style={{ color: "#a5b4fc", fontSize: 11, letterSpacing: 2, margin:
              <p style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#f87171"
            </div>
            <div style={{ background: "#0f2218", borderRadius: 16, padding: "18px",
              <p style={{ color: "#4ade80", fontSize: 11, letterSpacing: 2, margin:
              <p style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "#4ade80"
thic Ne
b4b 100
px", te }}>뚄시
{ colo
on: "st
 label]
b === k x solid
rginBot
border:
"0 0 6p
}}>{fm
border:
"0 0 6p
 }}>{fm
r

       </div>
    </div>
    <div style={{ background: "#ffffff06", borderRadius: 16, padding: "18px",
      <p style={{ color: "#a0a0b8", fontSize: 12, margin: "0 0 14px", letterSp
      {groups.map(g => {
        const total = fixedItems.filter(i => i.group === g).reduce((s, i) => s
        const pct = totalFixed > 0 ? total / totalFixed * 100 : 0;
        return (
          <div key={g} style={{ marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", ma
              <span style={{ fontSize: 13, color: GROUP_COLORS[g] || "#fff" }}
              <span style={{ fontSize: 13, color: "#d0d0e8" }}>{fmt(total)}</s
            </div>
            <div style={{ height: 6, background: "#ffffff10", borderRadius: 3,
              <div style={{ height: "100%", width: `${pct}%`, background: GROU
            </div>
          </div>
); })}
    </div>
    <div style={{ background: "#ffffff06", borderRadius: 16, padding: "18px",
<p style={{ color: "#a0a0b8", fontSize: 12, margin: "0 0 14px", letterSp {["폐인 계", "똥뗀모찌", "골카"].map(key => (
        <div key={key} style={{ marginBottom: 12 }}>
          <p style={{ fontSize: 13, color: "#c0c0d8", margin: "0 0 4px" }}>{ke
          <textarea value={memos[key]} onChange={e => saveMemo(key, e.target.v
placeholder="메모 입력..." rows={2}
            style={{ width: "100%", background: "#ffffff08", border: "1px soli
        </div>
))} </div>
</div> )}
{tab === "fixed" && (
  <div>
<div style={{ display: "flex", justifyContent: "space-between", alignItems <p style={{ color: "#a0a0b8", fontSize: 13, margin: 0 }}>월 고정지출 <span <button onClick={() => setShowAddFixed(true)} style={{ padding: "8px 16p
    </div>
    {groups.map(g => (
      <div key={g} style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBot
          <div style={{ width: 8, height: 8, borderRadius: "50%", background:
          <p style={{ color: GROUP_COLORS[g] || "#fff", fontSize: 13, fontWeig
        </div>
        {fixedItems.filter(i => i.group === g).map(item => (
marginB
acing:
+ (Num
rginBot
>● {g}<
pan>
 overfl
P_COLOR
border:
acing:
y}</p>
alue)}
d #ffff
: "cent
style=
x", bor
tom: 10
GROUP_C
ht: 700
{

         <div key={item.id} style={{ background: "#ffffff06", borderRadius: 1
          {editingFixed === item.id ? (
            <div>
              <input defaultValue={item.name} onBlur={e => saveFixed(item.id
              <input defaultValue={item.amount} type="number" onBlur={e => s
              <input defaultValue={item.account} onBlur={e => saveFixed(item
              <input defaultValue={item.note} onBlur={e => saveFixed(item.id
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button onClick={() => setEditingFixed(null)} style={{ ...bt
                <button onClick={() => { deleteFixed(item.id); setEditingFix
              </div>
</div> ):(
            <div style={{ display: "flex", alignItems: "center", gap: 10, cu
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-betwee
                  <span style={{ fontWeight: 600, fontSize: 15 }}>{item.name
                  <span style={{ color: item.amount ? "#f87171" : "#606080",
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
                  {item.account && <span style={{ color: "#606080", fontSize
                  {item.note && <span style={{ color: "#a0a0b8", fontSize: 1
                </div>
</div>
              <span style={{ color: "#404060", fontSize: 18 }}>›</span>
            </div>
)} </div>
))} </div>
  ))}
  {showAddFixed && (
    <div style={{ position: "fixed", inset: 0, background: "#000000cc", disp
      <div onClick={e => e.stopPropagation()} style={{ background: "#1a1a2e"
<h3 style={{ margin: "0 0 16px" }}>고정지출 추가</h3>
<select value={newFixed.group} onChange={e => setNewFixed(f => ({ ..
{["구독","주거","통신","보험/저축","기부","기타"].map(g => <option key={g} </select>
<input placeholder="항목명 *" value={newFixed.name} onChange={e => set <input placeholder="금액 (원)" type="number" value={newFixed.amount} o <input placeholder="결제수단" value={newFixed.account} onChange={e => s <input placeholder="메모" value={newFixed.note} onChange={e => setNew <button onClick={addFixed} style={{ width: "100%", padding: "14px",
      </div>
    </div>
)} </div>
2, padd
, "name
aveFixe
.id, "a
, "note
nStyle,
ed(null
rsor: "
n" }}>
}</span
 fontWe
: 11 }} 1 }}>
lay: "f
, borde
.f, gro
>{g}</
NewFix
nChang
 etNewF
Fixed(f
borderR
 o
e e

 )}
        {tab === "accounts" && (
          <div>
<p style={{ color: "#a0a0b8", fontSize: 13, margin: "0 0 16px" }}>총 잔액 <s {accounts.map(acc => (
              <div key={acc.id} style={{ background: "#ffffff06", borderRadius: 16, pa
                {editingAccount === acc.id ? (
                  <div>
                    <p style={{ color: acc.color, fontWeight: 700, margin: "0 0 10px"
                    <input type="number" defaultValue={acc.balance} onBlur={e => saveA
                    <button onClick={() => setEditingAccount(null)} style={{ ...btnSty
</div> ):(
                  <div style={{ display: "flex", alignItems: "center", gap: 12, cursor
                    <div style={{ width: 44, height: 44, borderRadius: 12, background:
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 15 }}>
                      <p style={{ margin: 0, color: acc.balance > 0 ? "#4ade80" : "#60
                    </div>
                    <span style={{ color: "#404060", fontSize: 18 }}>›</span>
                  </div>
)} </div>
            ))}
            <div style={{ background: "#1a1020", borderRadius: 16, padding: "16px 18px
              <p style={{ color: "#fbbf24", fontSize: 12, margin: "0 0 10px", letterSp
              <div style={{ display: "flex", justifyContent: "space-between", marginBo
<span style={{ color: "#a0a0b8", fontSize: 14 }}>신용대출</span>
<span style={{ color: "#f0ede8", fontWeight: 600 }}>2.6억 (4.171%)</spa </div>
            </div>
          </div>
)} </div>
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#121
        <div style={{ maxWidth: 520, margin: "0 auto", display: "flex", justifyContent
<p style={{ color: "#404060", fontSize: 12, margin: 0 }}>뚄시미네 가족 기획재정 </div>
      </div>
    </div>
); }
