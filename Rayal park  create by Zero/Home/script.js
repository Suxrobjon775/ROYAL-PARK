 let progress = document.getElementById("progress");
    let width = 0;
    // Progressni 5 sekundda to‘ldirish
    let interval = setInterval(() => {
      if (width >= 70) {
        clearInterval(interval);
        document.getElementById("loader").style.display = "none";
        document.getElementById("content").style.display = "block";
      } else {
        width += 2; // har safar 2% qo‘shiladi
        progress.style.width = width + "%";
      }
    }, 70); // 10ms da yangilanadi