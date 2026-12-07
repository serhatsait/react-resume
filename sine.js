const robot = require("robotjs");

function moveMouseRandomly() {
    // Ekran boyutlarını al
    const screenSize = robot.getScreenSize();
    const screenWidth = screenSize.width;
    const screenHeight = screenSize.height;

    // Rastgele x ve y koordinatları oluştur
    const randomX = Math.floor(Math.random() * screenWidth);
    const randomY = Math.floor(Math.random() * screenHeight);

    // Fareyi rastgele konuma hareket ettir
    robot.moveMouseSmooth(randomX, randomY);
}

// Belirli aralıklarla rastgele fare hareketi gerçekleştirme işlemi
const interval = 10000; // 3 saniyede bir
// const duration = 1800000 * 1 ; // 1 saat

// sürekli çalıştırma
setInterval(moveMouseRandomly, interval);

// Belirli bir süre sonra fonksiyonu durdurma
// Fonksiyonu belirtilen süre boyunca çalıştırma
// const timerId = setInterval(moveMouseRandomly, interval);

// Belirli bir süre sonra fonksiyonu durdurma
// setTimeout(() => {
//     clearInterval(timerId); // setInterval ile oluşturulan zamanlayıcıyı temizle
// }, duration);
