 const hour = new Date().getHours();
  let greet = "Selamat Datang ☕";
  if(hour>=5 && hour<=11) greet="Selamat Pagi ☕";
  else if(hour<=14) greet="Selamat Siang ☕";
  else if(hour<=17) greet="Selamat Sore ☕";
  else greet="Selamat Malam ☕";
  document.getElementById("greeting").innerText = greet;