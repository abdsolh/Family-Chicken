const chickenItems = [
    {name:'فخاد', priceKilo:818651, img:'images/items/chicken-01.svg'},
    {name:'جوانح', priceKilo:363250, img:'images/items/chicken-02.svg'},
    {name:'مسحب', priceKilo:620000, img:'images/items/chicken-03.svg'},
    {name:'سفاين', priceKilo:550000, img:'images/items/chicken-04.svg'},
    {name:'دبوس', priceKilo:218550, img:'images/items/chicken-05.svg'},
    {name:'وراك', priceKilo:150000, img:'images/items/chicken-06.svg'},
    {name:'فروج كامل', priceKilo:368803, img:'images/items/chicken-07.svg'},
    {name:'سودة', priceKilo:270000, img:'images/items/chicken-08.svg'},
    {name:'رقاب سناسل 10 كيلو', priceKilo:100000, img:'images/items/chicken-09.svg'},
    {name:'رقاب', priceKilo:50000, img:'images/items/chicken-10.svg'},
    {name:'قوانص', priceKilo:244958, img:'images/items/chicken-11.svg'},
    {name:'قوانص منضف', priceKilo:100000, img:'images/items/chicken-12.svg'},
    {name:'متبلات أكسترا', priceKilo:700000, img:'images/items/chicken-13.svg'},
    {name:'كرسبي', priceKilo:680000, img:'images/items/chicken-14.svg'},
    {name:'اسكالوب', priceKilo:818651, img:'images/items/chicken-15.svg'},
    {name:'طاووق', priceKilo:650000, img:'images/items/chicken-16.svg'},
    {name:'طاووق ابيض', priceKilo:650000, img:'images/items/chicken-17.svg'},
    {name:'فاهيتا', priceKilo:650000, img:'images/items/chicken-18.svg'},
    {name:'شاورما', priceKilo:650000, img:'images/items/chicken-19.svg'},
    {name:'فخاد متبلي', priceKilo:180000, img:'images/items/chicken-20.svg'},
    {name:'جوانح متبلي', priceKilo:365161, img:'images/items/chicken-21.svg'},
    {name:'دبوس متبلي', priceKilo:300000, img:'images/items/chicken-22.svg'}
];

const dairyItems = [
    {name:'جبنة صفراء', priceKilo:100000, img:'images/items/dairy-01.svg'},
    {name:'جبنة بيضا', priceKilo:100000, img:'images/items/dairy-02.svg'},
    {name:'جبنة فيتا', priceKilo:636527, img:'images/items/dairy-03.svg'},
    {name:'دوبل كريم', priceKilo:797297, img:'images/items/dairy-04.svg'},
    {name:'مشللة', priceKilo:130000, img:'images/items/dairy-05.svg'},
    {name:'حلوم', priceKilo:1479765, img:'images/items/dairy-06.svg'},
    {name:'عكاوي بلدي', priceKilo:1361384, img:'images/items/dairy-07.svg'},
    {name:'عكاوي تشيكي', priceKilo:170000, img:'images/items/dairy-08.svg'},
    {name:'لبن', priceKilo:239039, img:'images/items/dairy-09.svg'},
    {name:'لبنة', priceKilo:80000, img:'images/items/dairy-10.svg'}
];

const oliveItems = [
    {name:'زيتون أسود', priceKilo:896965, img:'images/items/olive-01.svg'},
    {name:'زيتون أخضر', priceKilo:1161046, img:'images/items/olive-02.svg'},
    {name:'زيتون أسود مقطع', priceKilo:805903, img:'images/items/olive-03.svg'},
    {name:'زيتون محشي', priceKilo:120000, img:'images/items/olive-04.svg'},
    {name:'زيتون مشوي', priceKilo:130000, img:'images/items/olive-05.svg'}
];

let order = JSON.parse(sessionStorage.getItem('familyChickenOrder') || '{}');
let customerDetails = JSON.parse(sessionStorage.getItem('familyChickenDetails') || '{}');
const phone = '96170148022';

function createItems(containerId, items) {
    const container = document.getElementById(containerId);
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item';
        const priceAvailable = Number.isFinite(item.priceKilo) && item.priceKilo > 0;
        div.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="info">
                <div>${item.name}</div>
                ${priceAvailable
                    ? `<div class="price">سعر الكيلو: ${formatMoney(item.priceKilo)}</div>
                       <label>الكمية بالكيلو:</label>
                       <input type="number" min="0" step="0.001" placeholder="الكمية بالكيلو" id="qty-${item.name}">
                       <label>المبلغ المراد صرفه:</label>
                       <input type="number" min="0" step="1" placeholder="المبلغ بالليرة" id="amt-${item.name}">
                       <button onclick="addToInvoice('${item.name}', ${item.priceKilo})">إضافة إلى الفاتورة</button>`
                    : `<div class="price">السعر غير متوفر، لا يمكن إضافته للطلب</div>
                       <button disabled>السعر غير متوفر</button>`}
            </div>
        `;
        container.appendChild(div);
    });
}

function saveOrder() {
    sessionStorage.setItem('familyChickenOrder', JSON.stringify(order));
}

function formatQuantity(quantity) {
    return Number(quantity.toFixed(3)).toLocaleString('ar-LB', {maximumFractionDigits:3});
}

function formatMoney(amount) {
    return `${Math.round(amount).toLocaleString('ar-LB')} ليرة`;
}

function addToInvoice(name, priceKilo) {
    const qtyInput = document.getElementById(`qty-${name}`).value;
    const amtInput = document.getElementById(`amt-${name}`).value;
    let qty = 0;

    if (!qtyInput && !amtInput) {
        alert('أدخل الكمية بالكيلو أو المبلغ المراد صرفه');
        return;
    }

    if (qtyInput) {
        qty = parseFloat(qtyInput);
        if (!Number.isFinite(qty) || qty <= 0) {
            alert('أدخل كمية صحيحة أكبر من صفر');
            return;
        }
    } else {
        const amount = parseFloat(amtInput);
        if (!Number.isFinite(amount) || amount <= 0) {
            alert('أدخل مبلغاً صحيحاً أكبر من صفر');
            return;
        }
        qty = amount / priceKilo;
    }

    if (!Number.isFinite(qty) || qty <= 0) {
        alert('تعذر حساب الكمية');
        return;
    }

    order[name] = {priceKilo, qty};
    saveOrder();
    updateInvoice();
}

function updateInvoice() {
    let total = 0;
    let html = '';
    for (const item in order) {
        const sub = Math.round(order[item].priceKilo * order[item].qty);
        total += sub;
        html += `<div class="invoice-row">
                    <span>${item} × ${formatQuantity(order[item].qty)} كيلو = ${formatMoney(sub)}</span>
                    <button type="button" class="remove-item" onclick="removeFromInvoice('${item}')">حذف</button>
                 </div>`;
    }
    document.getElementById('list').innerHTML = html || 'لا يوجد طلب';
    document.getElementById('total').innerText = formatMoney(total);
}

function removeFromInvoice(name) {
    delete order[name];
    saveOrder();
    updateInvoice();
}

function clearCart() {
    order = {};
    saveOrder();
    updateInvoice();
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

    let text = `🧾 طلب جديد\nالزبون: ${name}\nموعد الاستلام: ${time}\n----------------`;
    let totalAll = 0;
    for (const item in order) {
        const sub = Math.round(order[item].priceKilo * order[item].qty);
        totalAll += sub;
        text += `\n${item} × ${formatQuantity(order[item].qty)} كيلو = ${sub.toLocaleString('ar-LB')} ليرة`;
    }
    text += `\n----------------\n💰 المجموع: ${totalAll.toLocaleString('ar-LB')} ليرة`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
}

document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('customerName');
    const timeInput = document.getElementById('pickupTime');
    if (nameInput) {
        nameInput.value = customerDetails.name || '';
        nameInput.addEventListener('input', () => {
            customerDetails.name = nameInput.value;
            sessionStorage.setItem('familyChickenDetails', JSON.stringify(customerDetails));
        });
    }
    if (timeInput) {
        timeInput.value = customerDetails.time || '';
        timeInput.addEventListener('input', () => {
            customerDetails.time = timeInput.value;
            sessionStorage.setItem('familyChickenDetails', JSON.stringify(customerDetails));
        });
    }
    updateInvoice();
});
