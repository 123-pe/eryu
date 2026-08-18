const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const DB_FILE = path.join(__dirname, 'db.json');

const defaultData = {
  adminPwd: "8188",
  phone: "13800138000",
  address: "广州市天河区耳域养生会所",
  categories: [
    {
      name: "SPA放松系列",
      icon: "💧",
      items: [
        { id: 1, name: "指尖呓语一式", duration: "30分钟", price: 299, desc: "30分钟正面柔式按摩", tag: "尝鲜体验", tagColor: "#e74c3c" },
        { id: 2, name: "活筋泰极（泰式）", duration: "80分钟", price: 299, desc: "60分钟全身舒展+20分钟头疗，拉筋扳腿、跪背踩背，解乏拉伸一步到位", tag: "", tagColor: "" },
        { id: 3, name: "宝岛精油SPA", duration: "80分钟", price: 369, desc: "70分钟全身经络精油推油+10分钟头疗，疏通经络、舒缓肌肉紧绷", tag: "", tagColor: "" },
        { id: 4, name: "指享私语", duration: "50分钟", price: 399, desc: "15分钟背面+35分钟正面，轻柔掌指点压全身，融合泰式舒缓感，身心同步放松", tag: "", tagColor: "" },
        { id: 5, name: "指尖呓语（柔式）", duration: "70分钟", price: 499, desc: "5分钟泰式放松+25分钟背部柔式+40分钟正面柔式，细腻酥麻，全身深度解压", tag: "热门推荐", tagColor: "#e67e22" }
      ]
    },
    {
      name: "采耳系列",
      icon: "👂",
      items: [
        { id: 6, name: "意境唐式采耳", duration: "60分钟", price: 199, desc: "头部放松+耳道清洁+耳膜舒缓+羽毛抚触+耳穴护理+杀菌滴耳，全套沉浸式体验", tag: "", tagColor: "" },
        { id: 7, name: "豪华唐采", duration: "70分钟", price: 299, desc: "A款 50分钟意境采耳+20分钟指尖呓语放松（男宾）；B款 40分钟意境采耳+15分钟头疗+15分钟肩颈调理（通用）", tag: "", tagColor: "" }
      ]
    }
  ],
  technicians: [
    { id: 1, name: "技师1", photo: "", height: "", weight: "", intro: "" },
    { id: 2, name: "技师2", photo: "", height: "", weight: "", intro: "" },
    { id: 3, name: "技师3", photo: "", height: "", weight: "", intro: "" },
    { id: 4, name: "技师4", photo: "", height: "", weight: "", intro: "" },
    { id: 5, name: "技师5", photo: "", height: "", weight: "", intro: "" },
    { id: 6, name: "技师6", photo: "", height: "", weight: "", intro: "" },
    { id: 7, name: "技师7", photo: "", height: "", weight: "", intro: "" },
    { id: 8, name: "技师8", photo: "", height: "", weight: "", intro: "" }
  ]
};

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
}

function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

app.get('/api/data', (req, res) => {
  const db = readDB();
  res.json({ categories: db.categories, technicians: db.technicians, phone: db.phone, address: db.address });
});

app.post('/api/verify', (req, res) => {
  const { pwd } = req.body;
  const db = readDB();
  res.json({ ok: pwd === db.adminPwd });
});

app.post('/api/save', (req, res) => {
  const { pwd, categories, technicians, phone, address } = req.body;
  const db = readDB();
  if (pwd !== db.adminPwd) return res.json({ ok: false, msg: '密码错误' });
  if (categories) db.categories = categories;
  if (technicians) db.technicians = technicians;
  if (phone !== undefined) db.phone = phone;
  if (address !== undefined) db.address = address;
  writeDB(db);
  res.json({ ok: true });
});

app.post('/api/changepwd', (req, res) => {
  const { oldPwd, newPwd } = req.body;
  const db = readDB();
  if (oldPwd !== db.adminPwd) return res.json({ ok: false });
  db.adminPwd = newPwd;
  writeDB(db);
  res.json({ ok: true });
});

const HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>耳域养生会所项目价目卡</title>
<style>
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:#f5efe4;color:#3a2e1f;min-height:100vh;padding-bottom:100px}
.header{background:linear-gradient(135deg,#4a3728 0%,#6b4f3a 50%,#4a3728 100%);color:#f5efe4;padding:50px 20px 40px;text-align:center;position:relative;overflow:hidden}
.header::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 30px,rgba(255,255,255,.02) 30px,rgba(255,255,255,.02) 60px)}
.badge{display:inline-block;background:rgba(212,175,55,.2);border:1px solid rgba(212,175,55,.4);color:#d4af37;padding:6px 16px;border-radius:20px;font-size:13px;margin-bottom:16px;position:relative}
.badge::before{content:"●";color:#d4af37;margin-right:6px;font-size:10px}
.header h1{font-size:32px;font-weight:700;letter-spacing:4px;margin-bottom:12px;position:relative}
.divider{display:flex;align-items:center;justify-content:center;gap:12px;margin:14px 0;position:relative}
.divider span{width:50px;height:1px;background:linear-gradient(90deg,transparent,#d4af37)}
.divider i{width:8px;height:8px;background:#d4af37;transform:rotate(45deg)}
.header p{font-size:15px;color:#c9b896;letter-spacing:3px;position:relative}
.call-btn{display:block;width:85%;max-width:400px;margin:24px auto 0;background:linear-gradient(135deg,#c9a84c,#b8942f);color:#fff;border:none;padding:14px;border-radius:30px;font-size:16px;font-weight:600;cursor:pointer;position:relative;box-shadow:0 4px 15px rgba(201,168,76,.3)}
.call-btn:active{transform:scale(.97)}
.category{padding:24px 16px 8px}
.cat-header{display:flex;align-items:center;gap:10px;margin-bottom:16px}
.cat-icon{width:44px;height:44px;background:linear-gradient(135deg,#c9a84c,#b8942f);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 2px 8px rgba(184,148,47,.3)}
.cat-title{font-size:22px;font-weight:700;color:#4a3728}
.card{background:#faf6ee;border-radius:16px;padding:20px;margin-bottom:14px;position:relative;box-shadow:0 2px 12px rgba(74,55,40,.08);border-left:4px solid #c9a84c;overflow:hidden}
.card.hot{background:linear-gradient(135deg,#fff5eb,#faf6ee);border-left-color:#e67e22}
.card.new{background:linear-gradient(135deg,#fef0f0,#faf6ee);border-left-color:#e74c3c;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{box-shadow:0 2px 12px rgba(231,76,60,.15)}50%{box-shadow:0 2px 20px rgba(231,76,60,.3)}}
.card-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px}
.card-name{font-size:18px;font-weight:700;color:#3a2e1f;flex:1;padding-right:8px}
.card-price{font-size:24px;font-weight:800;color:#b8942f;white-space:nowrap}
.card-price small{font-size:14px;font-weight:600}
.card-duration{display:flex;align-items:center;gap:4px;font-size:13px;color:#8a7a60;margin-bottom:10px}
.card-duration::before{content:"⏱";font-size:12px}
.card-desc{font-size:14px;color:#6b5d48;line-height:1.6;border-top:1px dashed #d4c4a8;padding-top:10px}
.tag{position:absolute;top:0;right:0;padding:4px 12px;font-size:11px;font-weight:700;color:#fff;border-radius:0 16px 0 12px;letter-spacing:1px}
.tag.hot-tag{background:linear-gradient(135deg,#e67e22,#d35400)}
.tag.new-tag{background:linear-gradient(135deg,#e74c3c,#c0392b)}
.bottom-bar{position:fixed;bottom:0;left:0;right:0;background:#fff;padding:12px 16px;display:flex;gap:10px;box-shadow:0 -2px 12px rgba(0,0,0,.1);z-index:100}
.bottom-btn{flex:1;padding:14px;border:none;border-radius:28px;font-size:15px;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
.btn-call{background:linear-gradient(135deg,#c9a84c,#b8942f);color:#fff}
.btn-nav{background:#3a2e1f;color:#f5efe4}
.admin-btn{position:fixed;top:12px;right:12px;width:32px;height:32px;background:rgba(255,255,255,.15);border:none;border-radius:50%;color:#fff;font-size:14px;cursor:pointer;z-index:200;display:flex;align-items:center;justify-content:center}
.modal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:300;align-items:center;justify-content:center;padding:20px}
.modal.show{display:flex}
.modal-box{background:#fff;border-radius:16px;width:100%;max-width:400px;max-height:85vh;overflow-y:auto;padding:24px}
.modal-box h3{font-size:18px;margin-bottom:16px;text-align:center;color:#4a3728}
.modal-box input,.modal-box textarea{width:100%;padding:10px 12px;border:1px solid #ddd;border-radius:8px;font-size:14px;margin-bottom:10px;font-family:inherit}
.modal-box textarea{min-height:60px;resize:vertical}
.modal-btn{width:100%;padding:12px;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;margin-top:6px}
.modal-btn.primary{background:linear-gradient(135deg,#c9a84c,#b8942f);color:#fff}
.modal-btn.secondary{background:#f0ebe0;color:#4a3728}
.edit-item{background:#f9f6ef;border-radius:10px;padding:12px;margin-bottom:10px;border:1px solid #e8dfc8}
.edit-item label{font-size:12px;color:#8a7a60;display:block;margin-bottom:2px}
.edit-item input,.edit-item textarea{margin-bottom:6px;font-size:13px;padding:8px}
.row{display:flex;gap:8px}
.row>*{flex:1}
.toast{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.8);color:#fff;padding:12px 24px;border-radius:8px;font-size:14px;z-index:999;display:none}
.toast.show{display:block}
.tech-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:16px}
.tech-card{text-align:center}
.tech-avatar{width:100%;aspect-ratio:1;border-radius:50%;background:#e8dfc8;display:flex;align-items:center;justify-content:center;font-size:24px;color:#b8942f;overflow:hidden}
.tech-avatar img{width:100%;height:100%;object-fit:cover}
.tech-name{font-size:12px;margin-top:6px;color:#4a3728}
.section-title{font-size:16px;font-weight:700;color:#4a3728;padding:16px 16px 8px;display:flex;align-items:center;gap:8px}
.section-title::before{content:"";width:3px;height:16px;background:#c9a84c;border-radius:2px}
</style>
</head>
<body>
<button class="admin-btn" onclick="showLogin()">⚙</button>
<div class="header">
<div class="badge">专业养生</div>
<h1>耳域·养生会所</h1>
<div class="divider"><span></span><i></i><span></span></div>
<p>专业采耳 · 养生SPA · 舒缓放松</p>
<button class="call-btn" onclick="callPhone()">📞 一键拨打预约</button>
</div>
<div id="content"></div>
<div class="section-title">金牌技师</div>
<div class="tech-grid" id="techGrid"></div>
<div class="bottom-bar">
<button class="bottom-btn btn-call" onclick="callPhone()">📞 一键拨打</button>
<button class="bottom-btn btn-nav" onclick="navigate()">🧭 导航到店</button>
</div>
<div class="modal" id="loginModal">
<div class="modal-box">
<h3>管理员登录</h3>
<input type="password" id="pwdInput" placeholder="请输入管理密码">
<button class="modal-btn primary" onclick="login()">确认登录</button>
<button class="modal-btn secondary" onclick="closeModal('loginModal')">取消</button>
</div>
</div>
<div class="modal" id="adminModal">
<div class="modal-box">
<h3>管理后台</h3>
<div id="adminContent"></div>
<button class="modal-btn primary" onclick="saveAll()">💾 保存全部修改</button>
<button class="modal-btn secondary" onclick="changePwd()">🔑 修改密码</button>
<button class="modal-btn secondary" onclick="closeModal('adminModal')">关闭</button>
</div>
</div>
<div class="toast" id="toast"></div>
<script>
let appData = {categories:[],technicians:[],phone:"",address:""};
let isAdmin = false;
function showToast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000)}
function closeModal(id){document.getElementById(id).classList.remove('show')}
function showLogin(){document.getElementById('loginModal').classList.add('show');document.getElementById('pwdInput').focus()}
async function loadData(){
try{
const res=await fetch('/api/data');
appData=await res.json();
render();
}catch(e){showToast('加载失败，请刷新')}
}
function render(){
const c=document.getElementById('content');
c.innerHTML=appData.categories.map(cat=>'<div class="category"><div class="cat-header"><div class="cat-icon">'+cat.icon+'</div><div class="cat-title">'+cat.name+'</div></div>'+cat.items.map(item=>{
const isNew=item.tag==='尝鲜体验';
const isHot=item.tag==='热门推荐';
const cls=isNew?'card new':isHot?'card hot':'card';
const tagHtml=item.tag?'<div class="tag '+(isHot?'hot-tag':'new-tag')+'">'+item.tag+'</div>':'';
return '<div class="'+cls+'">'+tagHtml+'<div class="card-top"><div class="card-name">'+item.name+'</div><div class="card-price"><small>¥</small>'+item.price+'</div></div><div class="card-duration">'+item.duration+'</div><div class="card-desc">'+item.desc+'</div></div>';
}).join('')+'</div>').join('');
const tg=document.getElementById('techGrid');
tg.innerHTML=appData.technicians.map(t=>'<div class="tech-card"><div class="tech-avatar">'+(t.photo?'<img src="'+t.photo+'">':'👩')+'</div><div class="tech-name">'+t.name+'</div></div>').join('');
}
function callPhone(){if(appData.phone)window.location.href='tel:'+appData.phone;else showToast('未设置电话')}
function navigate(){if(appData.address)window.open('https://maps.google.com/?q='+encodeURIComponent(appData.address));else showToast('未设置地址')}
async function login(){
const pwd=document.getElementById('pwdInput').value;
try{
const res=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pwd})});
const r=await res.json();
if(r.ok){isAdmin=true;closeModal('loginModal');document.getElementById('pwdInput').value='';openAdmin();}else showToast('密码错误');
}catch(e){showToast('网络错误')}
}
function openAdmin(){
const ac=document.getElementById('adminContent');
let html='<label style="font-size:12px;color:#8a7a60">联系电话</label><input id="admPhone" value="'+appData.phone+'"><label style="font-size:12px;color:#8a7a60">门店地址</label><input id="admAddress" value="'+appData.address+'">';
appData.categories.forEach((cat,ci)=>{
html+='<div style="margin:14px 0 8px;font-weight:700;color:#4a3728">'+cat.name+'</div>';
cat.items.forEach((item,ii)=>{
html+='<div class="edit-item"><label>项目名称</label><input data-ci="'+ci+'" data-ii="'+ii+'" data-f="name" value="'+item.name+'"><div class="row"><div><label>时长</label><input data-ci="'+ci+'" data-ii="'+ii+'" data-f="duration" value="'+item.duration+'"></div><div><label>价格</label><input data-ci="'+ci+'" data-ii="'+ii+'" data-f="price" value="'+item.price+'" type="number"></div></div><label>介绍</label><textarea data-ci="'+ci+'" data-ii="'+ii+'" data-f="desc">'+item.desc+'</textarea><label>标签（留空=无，尝鲜体验/热门推荐）</label><input data-ci="'+ci+'" data-ii="'+ii+'" data-f="tag" value="'+(item.tag||'')+'"></div>';
});
});
html+='<div style="margin:14px 0 8px;font-weight:700;color:#4a3728">技师管理</div>';
appData.technicians.forEach((t,ti)=>{
html+='<div class="edit-item"><div class="row"><div><label>姓名</label><input data-ti="'+ti+'" data-f="name" value="'+t.name+'"></div><div><label>身高</label><input data-ti="'+ti+'" data-f="height" value="'+t.height+'"></div></div><label>照片URL</label><input data-ti="'+ti+'" data-f="photo" value="'+t.photo+'"><label>简介</label><textarea data-ti="'+ti+'" data-f="intro">'+t.intro+'</textarea></div>';
});
ac.innerHTML=html;
document.getElementById('adminModal').classList.add('show');
}
function collectEdits(){
document.querySelectorAll('[data-ci]').forEach(inp=>{
const ci=+inp.dataset.ci,ii=+inp.dataset.ii,f=inp.dataset.f;
appData.categories[ci].items[ii][f]=f==='price'?+inp.value:inp.value;
});
document.querySelectorAll('[data-ti]').forEach(inp=>{
const ti=+inp.dataset.ti,f=inp.dataset.f;
appData.technicians[ti][f]=inp.value;
});
appData.phone=document.getElementById('admPhone').value;
appData.address=document.getElementById('admAddress').value;
}
async function saveAll(){
collectEdits();
const pwd=prompt('请输入管理密码确认保存：');
if(!pwd)return;
try{
const res=await fetch('/api/save',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({pwd,categories:appData.categories,technicians:appData.technicians,phone:appData.phone,address:appData.address})});
const r=await res.json();
if(r.ok){showToast('保存成功，所有设备已同步');render();}else showToast('密码错误，保存失败');
}catch(e){showToast('保存失败')}
}
async function changePwd(){
const old=prompt('当前密码：');if(!old)return;
const nw=prompt('新密码：');if(!nw)return;
try{
const res=await fetch('/api/changepwd',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({oldPwd:old,newPwd:nw})});
const r=await res.json();
showToast(r.ok?'密码修改成功':'原密码错误');
}catch(e){showToast('网络错误')}
}
loadData();
</script>
</body>
</html>`;

app.get('/', (req, res) => res.send(HTML));
app.get('*', (req, res) => res.send(HTML));

app.listen(PORT, () => console.log('耳域养生会所服务已启动，端口:' + PORT));
