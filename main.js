
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('smd-refresh');
  

  function refreshKPIs() {
   
    document.getElementById('smd-kpi-traffic').textContent = (Math.floor(Math.random()*16) + 36) + '%';
    document.getElementById('smd-kpi-air').textContent     = (Math.floor(Math.random()*13) + 80) + '%';
    document.getElementById('smd-kpi-water').textContent  = (Math.floor(Math.random()*18) + 58) + '%';
    document.getElementById('smd-kpi-energy').textContent  = (Math.floor(Math.random()*8)  + 90) + '%';


    var bars = document.querySelectorAll('.smd-bar');
    for (var i = 0; i < bars.length; i++) {
      bars[i].style.height = (Math.floor(Math.random()*61) + 25) + '%';
    }
  }

  btn.setAttribute('type', 'button');

  btn.addEventListener('click', refreshKPIs);
  refreshKPIs();
});
