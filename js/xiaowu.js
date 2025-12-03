
const xiaowu_mock_data = [
  { id: 1, title: "2024新款韩版宽松羽绒服女中长款", price: "299.00", img: "images/p1.jpg" },
  { id: 2, title: "纯棉白色T恤男士打底衫", price: "39.90", img: "images/p2.jpg" },
  { id: 3, title: "网红零食大礼包整箱送女友", price: "88.00", img: "images/p3.jpg" },
  { id: 4, title: "Apple/苹果 iPhone 15 Pro Max", price: "8999.00", img: "images/p4.jpg" },
  { id: 5, title: "家用静音无油空气炸锅", price: "159.00", img: "images/p5.jpg" },
  { id: 6, title: "ins风宿舍床上电脑桌", price: "25.00", img: "images/p6.jpg" }
];


function xiaowu_renderGoods() {
  const container = document.getElementById('xiaowu_goods_container');
  let htmlStr = '';

  xiaowu_mock_data.forEach(item => {

    htmlStr += `
            <div class="xiaowu_goods_card" onclick="xiaowu_goDetail(${item.id})">
                <img src="${item.img}" class="xiaowu_goods_img" alt="商品">
                <div class="xiaowu_goods_title">${item.title}</div>
                <div class="xiaowu_goods_price">¥ ${item.price}</div>
            </div>
        `;
  });

  container.innerHTML = htmlStr;
}


const xiaowu_icons = ["天猫新品", "今日爆款", "天猫国际", "饿了么", "天猫超市", "充值中心", "机票酒店", "金币庄园", "阿里拍卖", "淘宝吃货"];
function xiaowu_renderNav() {
  const nav = document.querySelector('.xiaowu_nav_grid');
  let html = '';
  xiaowu_icons.forEach((name, index) => {
    html += `
        <div class="xiaowu_nav_item">
            <div class="xiaowu_nav_img" style="background-color:hsl(${index * 36}, 70%, 80%)"></div>
            <div class="xiaowu_nav_text">${name}</div>
        </div>`;
  });
  nav.innerHTML = html;
}


window.onscroll = function () {
  const header = document.getElementById('xiaowu_header');
  if (window.scrollY > 50) {
    header.style.opacity = '0.9';
  } else {
    header.style.opacity = '1';
  }
};



function xiaowu_startTimer() {
  const display = document.getElementById('xiaowu_countdown');
  let time = 7200; // 2小时倒计时

  setInterval(() => {
    time--;
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;
    display.innerText = `距结束 ${h < 10 ? '0' + h : h}:${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  }, 1000);
}


function xiaowu_goDetail(id) {

  console.log("跳转商品ID:", id);
  alert("正在前往商品详情页...");

}


window.onload = function () {
  xiaowu_renderGoods();
  xiaowu_renderNav();
  xiaowu_startTimer();
}
function xiaowu_addToCart() {
  const toast = document.getElementById('xiaowu_toast');
  if (toast) {
    toast.style.display = 'block';

    setTimeout(() => {
      toast.style.display = 'none';
    }, 2000);
  } else {
    alert("已加入购物车！");
  }
}


function xiaowu_toggleFav(element) {
  const icon = element.querySelector('.fav_icon');

  if (element.style.color === 'orange') {
    element.style.color = '#666';
    icon.innerText = '⭐';
  } else {
    element.style.color = 'orange';
    icon.innerText = '★';
    alert("收藏成功！");
  }
}


function xiaowu_showSku() {
  alert("这里应该弹出一个底部菜单选择颜色和尺码。\n（作业演示：假装已选择‘黑色-XL’）");
}
let xiaowu_cart_data = [
  { id: 101, title: "2024春秋新款纯棉卫衣男宽松", sku: "浅灰; XL", price: 89.00, count: 1, checked: false, img: "images/p2.jpg" },
  { id: 102, title: "兰蔻小黑瓶精华肌底液30ml", sku: "30ml; 赠小样", price: 580.00, count: 1, checked: true, img: "images/p3.jpg" },
  { id: 103, title: "Nike耐克官方旗舰店运动鞋", sku: "黑白; 42码", price: 499.00, count: 1, checked: false, img: "images/p4.jpg" },
  { id: 104, title: "三只松鼠每日坚果大礼包", sku: "混合装; 750g", price: 129.00, count: 2, checked: false, img: "images/p1.jpg" }
];


function xiaowu_initCart() {
  renderList();
  updateTotal();
}


function renderList() {
  const box = document.getElementById('xiaowu_cart_list');
  if (!box) return;

  let html = '';
  xiaowu_cart_data.forEach((item, index) => {
    let checkClass = item.checked ? 'xiaowu_checkbox checked' : 'xiaowu_checkbox';

    html += `
        <div class="xiaowu_cart_item">
            <div class="${checkClass}" onclick="xiaowu_checkItem(${index})"></div>
            <img src="${item.img}" class="xiaowu_item_img">
            <div class="xiaowu_item_info">
                <div class="xiaowu_item_title">${item.title}</div>
                <div class="xiaowu_item_sku">${item.sku}</div>
                <div class="xiaowu_item_bottom">
                    <span class="xiaowu_item_price">¥ ${item.price}</span>
                    <div class="xiaowu_stepper">
                        <button onclick="xiaowu_changeCount(${index}, -1)">-</button>
                        <input type="text" value="${item.count}" readonly>
                        <button onclick="xiaowu_changeCount(${index}, 1)">+</button>
                    </div>
                </div>
            </div>
        </div>`;
  });
  box.innerHTML = html;
}


function xiaowu_checkItem(index) {
  xiaowu_cart_data[index].checked = !xiaowu_cart_data[index].checked;
  renderList();
  updateTotal();
}


function xiaowu_toggleAll() {
  const isAll = xiaowu_cart_data.every(item => item.checked);
  xiaowu_cart_data.forEach(item => item.checked = !isAll);
  renderList();
  updateTotal();
}


function xiaowu_changeCount(index, change) {
  let item = xiaowu_cart_data[index];
  if (item.count + change < 1) return;
  item.count += change;
  renderList();
  updateTotal();
}


function updateTotal() {
  let total = 0;
  let count = 0;
  let isAll = true;

  xiaowu_cart_data.forEach(item => {
    if (item.checked) {
      total += item.price * item.count;
      count += item.count;
    } else {
      isAll = false;
    }
  });

  if (xiaowu_cart_data.length === 0) isAll = false;


  document.getElementById('xiaowu_total_price').innerText = total.toFixed(2);
  document.getElementById('xiaowu_total_count').innerText = count;


  const allBtn = document.getElementById('xiaowu_check_all');
  if (allBtn) {
    allBtn.className = isAll ? 'xiaowu_checkbox checked' : 'xiaowu_checkbox';
  }
}
function xiaowu_clickMenu(menuName) {
  console.log("点击了菜单: " + menuName);
  if (menuName === '收货地址') {
    alert("进入地址管理");
  } else {
    alert("跳转到 " + menuName);
  }
}
/* 消息列表数据 */
const msgDataList = [
  { name: "优惠活动", desc: "双11预售开启！定金立减50元，点击查看详情...", time: "10:30", img: "images/icon1.png", count: 2 },
  { name: "菜鸟驿站", desc: "您的包裹已到达【南门快递柜】，请凭取件码取件。", time: "09:15", img: "images/icon2.png", count: 1 },
  { name: "阿迪达斯旗舰店", desc: "亲，您关注的商品补货啦，快来看看吧！", time: "昨天", img: "images/p1.jpg", count: 0 },
  { name: "88VIP会员中心", desc: "本月会员权益已发放，含优酷视频会员月卡。", time: "昨天", img: "images/icon1.png", count: 0 },
  { name: "美妆代购小红", desc: "亲，这款口红现在有现货哦，今晚发货。", time: "星期一", img: "images/p2.jpg", count: 5 }
];

function xiaowu_renderMsg() {
  const list = document.getElementById('xiaowu_msg_list');
  if (!list) return;

  let str = '';
  for (let i = 0; i < msgDataList.length; i++) {
    let item = msgDataList[i];
    // 如果有未读数，显示红点
    let badge = item.count > 0 ? `<div class="msg_badge">${item.count}</div>` : '';

    // 使用默认图片占位
    let img = item.img || 'images/avatar.jpg';

    str += `
        <div class="xiaowu_msg_row" onclick="alert('进入聊天')">
            <img src="${img}" class="xiaowu_msg_avatar">
            ${badge}
            <div class="xiaowu_msg_content">
                <div class="msg_title_row">
                    <span class="msg_name">${item.name}</span>
                    <span class="msg_time">${item.time}</span>
                </div>
                <div class="msg_desc">${item.desc}</div>
            </div>
        </div>`;
  }
  list.innerHTML = str;
}
function xiaowu_doLogin() {
  var u = document.getElementById('username').value;
  var p = document.getElementById('password').value;

  if (u === '' || p === '') {
    alert("请输入账号和密码");
    return;
  }

  // 简单的模拟登录交互
  alert("登录成功！欢迎回来，" + u);

  // 登录后跳转回个人中心或首页
  window.location.href = '4_profile.html';
}