const smallCups = document.querySelectorAll('.small-cup');
const water = document.getElementById('water');
const percentText = document.getElementById('percent');
const remain = document.getElementById('remain');
const litersText = document.getElementById('liters');
const CUP_ML = 250;                          
const TOTAL_ML = smallCups.length * CUP_ML; 
let selectedIndex = -1;

smallCups.forEach((cup, index) => {
    cup.addEventListener('click', () => {

        if (index === selectedIndex) {
            resetWater();
            selectedIndex = -1;
            return;
        }

        selectedIndex = index;
        updateWater(index);
    });
});

function resetWater() {
    smallCups.forEach(cup => cup.classList.remove('active'));
    water.style.height = '0%';
    percentText.innerText = '0%';
    remain.style.display = 'flex';
    remain.style.height = '100%';
    litersText.innerText = (TOTAL_ML / 1000) + 'L';
}

function updateWater(index) {
    smallCups.forEach((cup, i) => {
        if (i <= index) {
            cup.classList.add('active');
        } else {
            cup.classList.remove('active');
        }
    });

    const usedCups = index + 1;
    const usedML = usedCups * CUP_ML;
    const percent = (usedML / TOTAL_ML) * 100;
    water.style.height = percent + '%';
    percentText.innerText = Math.round(percent) + '%';
    const remainML = TOTAL_ML - usedML;
    const remainL = remainML / 1000;
    litersText.innerText = remainL + 'L';
    remain.style.height = (100 - percent) + '%';
    if (remainML === 0) {
        remain.style.display = 'none';
    } else {
        remain.style.display = 'flex';
    }
}
