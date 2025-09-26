// js/dashboard.js
// Requires Chart.js included in page before this file
(function(){
  // --- Live Clock (login time) ---
  function formatTime(date){
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  }
  function updateClock(){
    const el = document.getElementById('loginTime');
    if(!el) return;
    el.textContent = 'Login Time: ' + formatTime(new Date());
  }
  updateClock();
  setInterval(updateClock,1000);

  // --- Theme toggle ---
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(name){
    if(name==='dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('re_easy_theme',name);
  }
  (function initTheme(){
    const saved = localStorage.getItem('re_easy_theme')||'light';
    applyTheme(saved);
    if(themeBtn) themeBtn.textContent = saved==='dark' ? 'Light' : 'Dark';
  })();
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      const cur = document.documentElement.hasAttribute('data-theme') ? 'dark' : 'light';
      const next = cur==='dark' ? 'light' : 'dark';
      applyTheme(next);
      themeBtn.textContent = next==='dark' ? 'Light' : 'Dark';
    });
  }

  // --- Page data registry (you can replace these arrays with real API data) ---
  const DATA = {
    services: {labels:['Work Visa','Visit Visa','Courses','Umrah & Hajj'], values:[850,1200,630,960]},
    growth: {labels:['2019','2020','2021','2022','2023','2024','2025'], values:[100,150,200,260,320,400,480]},
    umrah: {labels:['2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
           values:[200,220,240,260,280,300,350,30,120,200,240,260,280]},
    courses: {labels:['2013','2014','2015','2016','2017','2018','2019','2020','2021','2022','2023','2024','2025'],
            instituteA:[30,40,45,50,55,60,65,10,25,30,45,50,60],
            instituteB:[20,25,30,35,40,45,50,8,20,25,30,35,45]},
    assessment: {labels:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], values:[40,50,60,70,65,80,90,85,75,60,55,45]}
  };

  // --- create charts helper ---
  function createBar(ctx,labels,values,opts){
    return new Chart(ctx,{
      type:'bar',
      data:{labels:labels,datasets:[{label:opts.label||'',data:values,backgroundColor:opts.bg||'#c24e00'}]},
      options:{responsive:true,plugins:{legend:{display:!!opts.showLegend}},scales:{y:{beginAtZero:true}}}
    });
  }
  function createLine(ctx,labels,values,opts){
    return new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:opts.label||'',data:values,borderColor:opts.border||'#080838',backgroundColor:opts.fill?opts.fill:'rgba(8,8,56,0.15)',fill:!!opts.fill,tension:0.3}]},options:{responsive:true}});
  }
  function createDonut(ctx,labels,values,opts){
    return new Chart(ctx,{type:'doughnut',data:{labels:labels,datasets:[{data:values,backgroundColor:opts.colors||['#080838','#c24e00','#4caf50','#ff9800']}]},options:{responsive:true,plugins:{legend:{position:'bottom'}}}});
  }

  // --- initialize charts on pages (depends on elements present) ---
  document.addEventListener('DOMContentLoaded', function(){
    // Services chart (bar)
    const sEl = document.getElementById('servicesChart');
    if(sEl) createBar(sEl.getContext('2d'),DATA.services.labels,DATA.services.values,{label:'Applications'});

    // Growth chart (line)
    const gEl = document.getElementById('growthChart');
    if(gEl) createLine(gEl.getContext('2d'),DATA.growth.labels,DATA.growth.values,{label:'Growth',fill:'rgba(8,8,56,0.12)'});

    // Visa pie
    const pEl = document.getElementById('visaPieChart');
    if(pEl) createDonut(pEl.getContext('2d'),DATA.services.labels,DATA.services.values,{});

    // Umrah chart
    const uEl = document.getElementById('umrahChart');
    if(uEl) createBar(uEl.getContext('2d'),DATA.umrah.labels,DATA.umrah.values,{label:'Pilgrims'});

    // Courses stacked bars
    const cEl = document.getElementById('coursesChart');
    if(cEl){
      new Chart(cEl.getContext('2d'),{
        type:'bar',
        data:{labels:DATA.courses.labels,datasets:[
          {label:'Institute A - Graduated',data:DATA.courses.instituteA,backgroundColor:'#080838'},
          {label:'Institute B - Graduated',data:DATA.courses.instituteB,backgroundColor:'#c24e00'}
        ]},
        options:{responsive:true,scales:{y:{beginAtZero:true}}}
      });
    }

    // Assessment chart
    const aEl = document.getElementById('assessmentChart');
    if(aEl) createLine(aEl.getContext('2d'),DATA.assessment.labels,DATA.assessment.values,{label:'Assessments'});

    // Auto-demo updates (simulate data change and charts update)
    setInterval(function(){
      // small random update to services values and update chart if present
      DATA.services.values = DATA.services.values.map(v => Math.max(0, v + Math.round((Math.random()-0.4)*30)));
      const chartInstances = Chart.instances || Chart.helpers && Chart.helpers.instances;
      // simple way: update known canvas ids if they exist
      if(window.Chart){
        ['servicesChart','visaPieChart','growthChart','umrahChart','coursesChart','assessmentChart'].forEach(id=>{
          const el = document.getElementById(id);
          if(!el) return;
          try{
            const chart = Chart.getChart(el);
            if(!chart) return;
            if(id==='servicesChart' || id==='visaPieChart'){
              chart.data.datasets[0].data = DATA.services.values;
            }
            if(id==='growthChart'){ 
              // push small next growth
              const next = Math.max(0, DATA.growth.values[DATA.growth.values.length-1] + Math.round((Math.random()-0.2)*40));
              DATA.growth.labels.push(new Date().getFullYear().toString());
              DATA.growth.values.push(next);
              chart.data.labels = DATA.growth.labels;
              chart.data.datasets[0].data = DATA.growth.values;
              if(chart.data.labels.length>12){ chart.data.labels.shift(); chart.data.datasets[0].data.shift(); }
            }
            chart.update();
          }catch(e){}
        });
      }
    },8000);

    // --- video upload via youtube link (dashboard videos page) ---
    const vidForm = document.getElementById('videoForm');
    if(vidForm){
      vidForm.addEventListener('submit',function(e){
        e.preventDefault();
        const url = document.getElementById('videoUrl').value.trim();
        if(!url) return alert('Paste YouTube watch or share URL');
        // parse video id
        const idMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
        const id = idMatch ? idMatch[1] : null;
        if(!id) return alert('Cannot detect video id. Use full youtube link.');
        // append to list
        const list = document.getElementById('videoList');
        const li = document.createElement('div');
        li.className='card';
        li.style.marginTop='8px';
        li.innerHTML = `<div style="display:flex;gap:12px;align-items:center">
          <iframe width="220" height="124" src="https://www.youtube.com/embed/${id}" frameborder="0" allowfullscreen></iframe>
          <div style="flex:1"><strong>Uploaded</strong><div class="small">${new Date().toLocaleString()}</div></div>
          </div>`;
        list.prepend(li);
        this.reset();
        alert('Video added to panel (embed only).');
      });
    }

    // --- Add service form handler (services page) ---
    const serviceForm = document.getElementById('serviceForm');
    if(serviceForm){
      serviceForm.addEventListener('submit', function(e){
        e.preventDefault();
        alert('New service created (demo).');
        this.reset();
      });
    }
  });
})();
 // create two charts using dataset in js/dashboard.js (DATA.courses is present)
    document.addEventListener('DOMContentLoaded',function(){
      if(window.Chart){
        const ctx = document.getElementById('coursesChart').getContext('2d');
        new Chart(ctx,{type:'bar',data:{labels:window.DATA?.courses?.labels || [],datasets:[{label:'Institute A',data:window.DATA?.courses?.instituteA || [],backgroundColor:'#080838'}]},options:{responsive:true}});
        const ctx2 = document.getElementById('coursesChart2').getContext('2d');
        new Chart(ctx2,{type:'bar',data:{labels:window.DATA?.courses?.labels || [],datasets:[{label:'Institute B',data:window.DATA?.courses?.instituteB || [],backgroundColor:'#c24e00'}]},options:{responsive:true}});
      }
    });
