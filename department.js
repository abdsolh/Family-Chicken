const chickenItems = [
    {name:'فخاد', priceKilo:160000, img:'images/thigh.jpg'},
    {name:'جوانح', priceKilo:175000, img:'images/wings.jpg'},
    {name:'مسحب', priceKilo:620000, img:'images/masahab.jpg'},
    {name:'سفاين', priceKilo:550000, img:'images/sfain.jpg'},
    {name:'دبوس', priceKilo:270000, img:'images/dabbos.jpg'},
    {name:'وراك', priceKilo:150000, img:'images/warak.jpg'},
    {name:'فروج كامل', priceKilo:290000, img:'images/farouj.jpg'},
    {name:'سودة', priceKilo:270000, img:'images/soda.jpg'},
    {name:'رقاب سناسل 10 كيلو', priceKilo:100000, img:'images/neck_chain.jpg'},
    {name:'رقاب', priceKilo:50000, img:'images/neck.jpg'},
    {name:'قوانص', priceKilo:50000, img:'images/gwans.jpg'},
    {name:'قوانص منضف', priceKilo:100000, img:'images/gwans_clean.jpg'},
    {name:'متبلات أكسترا', priceKilo:0, img:'images/mutbal_extra.jpg'},
    {name:'كرسبي', priceKilo:680000, img:'images/crispy.jpg'},
    {name:'اسكالوب', priceKilo:680000, img:'images/escalope.jpg'},
    {name:'طاووق', priceKilo:650000, img:'images/tawook.jpg'},
    {name:'طاووق ابيض', priceKilo:650000, img:'images/tawook_white.jpg'},
    {name:'فاهيتا', priceKilo:650000, img:'images/fajita.jpg'},
    {name:'شاورما', priceKilo:650000, img:'images/shawarma.jpg'},
    {name:'فخاد متبلي', priceKilo:180000, img:'images/thigh_spicy.jpg'},
    {name:'جوانح متبلي', priceKilo:210000, img:'images/wings_spicy.jpg'},
    {name:'دبوس متبلي', priceKilo:300000, img:'images/dabbos_spicy.jpg'}
];

const dairyItems = [
    {name:'جبنة صفراء', priceKilo:100000, img:'images/cheese_yellow.jpg'},
    {name:'جبنة بيضا', priceKilo:100000, img:'images/cheese_white.jpg'},
    {name:'جبنة فيتا', priceKilo:120000, img:'images/feta.jpg'},
    {name:'دوبل كريم', priceKilo:150000, img:'images/double_cream.jpg'},
    {name:'مشللة', priceKilo:130000, img:'images/mashalla.jpg'},
    {name:'حلوم', priceKilo:140000, img:'images/haloumi.jpg'},
    {name:'عكاوي بلدي', priceKilo:160000, img:'images/akkawi_local.jpg'},
    {name:'عكاوي تشيكي', priceKilo:170000, img:'images/akkawi_czech.jpg'},
    {name:'لبن', priceKilo:50000, img:'images/laban.jpg'},
    {name:'لبنة', priceKilo:80000, img:'images/labneh.jpg'}
];

const oliveItems = [
    {name:'زيتون أسود', priceKilo:90000, img:'images/olive_black.jpg'},
    {name:'زيتون أخضر', priceKilo:90000, img:'images/olive_green.jpg'},
    {name:'زيتون أسود مقطع', priceKilo:95000, img:'images/olive_black_chopped.jpg'},
    {name:'زيتون محشي', priceKilo:120000, img:'images/olive_stuffed.jpg'},
    {name:'زيتون مشوي', priceKilo:130000, img:'images/olive_roasted.jpg'}
];

let order = JSON.parse(sessionStorage.getItem('familyChickenOrder') || '{}');
const phone = '70148022';

function createItems(containerId, items) {
    const container = document.getElementById(containerId);
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="info">
                <div>${item.name}</div>
                <div class="price">سعر الكيلو: ${item.priceKilo.toLocaleString()}</div>
                <label>الكمية بالكيلو:</label>
                <input type="number" min="0" placeholder="الكمية بالكيلو" id="qty-${item.name}">
                <label>المبلغ المراد صرفه:</label>
                <input type="number" min="0" placeholder="المبلغ بالليرة" id="amt-${item.name}">
                <button onclick="orderSingleItem('${item.name}', ${item.priceKilo})">📲 اطلب بواسطة الواتس اب</button>
            </div>
        `;
        container.appendChild(div);
    });
}

function saveOrder() {
    sessionStorage.setItem('familyChickenOrder', JSON.stringify(order));
}

function orderSingleItem(name, priceKilo) {
    const qtyInput = document.getElementById(`qty-${name}`).value;
    const amtInput = document.getElementById(`amt-${name}`).value;
    let qty = 0;

    if (qtyInput) qty = parseFloat(qtyInput);
    else if (amtInput) qty = parseFloat((amtInput / priceKilo).toFixed(2));
    else {
        alert('أدخل كمية أو مبلغ');
        return;
    }

    const nameCustomer = document.getElementById('customerName').value.trim();
    const pickupTime = document.getElementById('pickupTime').value;
    if (!nameCustomer || !pickupTime) {
        alert('أدخل اسم الزبون وموعد الاستلام');
        return;
    }

    order[name] = {priceKilo, qty};
    saveOrder();

    const subTotal = (priceKilo * qty).toLocaleString();
    let text = `🧾 طلب جديد:%0Aالزبون: ${nameCustomer}%0Aموعد الاستلام: ${pickupTime}%0A----------------%0A`;
    text += `${name} × ${qty} كيلو = ${subTotal}%0A----------------%0A💰 المجموع: ${subTotal}`;

    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    updateInvoice();
}

function updateInvoice() {
    let total = 0;
    let html = '';
    for (const item in order) {
        const sub = order[item].priceKilo * order[item].qty;
        total += sub;
        html += `${item} × ${order[item].qty} كيلو = ${sub.toLocaleString()}<br>`;
    }
    document.getElementById('list').innerHTML = html || 'لا يوجد طلب';
    document.getElementById('total').innerText = total.toLocaleString();
}

function sendWhatsApp() {
    const name = document.getElementById('customerName').value.trim();
    const time = document.getElementById('pickupTime').value;
    if (!name || !time) {
        alert('أدخل اسم الزبون وموعد الاستلام');
        return;
    }
    if (Object.keys(order).length === 0) {
        alert('لم يتم اختيار أي صنف');
        return;
    }

    let text = `🧾 طلب جديد:%0Aالزبون: ${name}%0Aموعد الاستلام: ${time}%0A----------------%0A`;
    let totalAll = 0;
    for (const item in order) {
        const sub = order[item].priceKilo * order[item].qty;
        totalAll += sub;
        text += `${item} × ${order[item].qty} كيلو = ${sub.toLocaleString()}%0A`;
    }
    text += `----------------%0A💰 المجموع: ${totalAll.toLocaleString()}`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
}
