// ── SHARED STATE (paste this block into every page or load via <script src="shared.js">) ──

const FF = window.FF || (() => {
  // ── DATA ──
  const state = {
    currentUser: JSON.parse(sessionStorage.getItem('ff_user') || 'null'),
    vehicles: JSON.parse(localStorage.getItem('ff_vehicles') || 'null') || [
      { id:'V001', name:'Tata Ace', plate:'MH01AB1234', type:'Van', capacity:1000, odo:12500, status:'Available', region:'Mumbai North', acqCost:450000, revenue:120000 },
      { id:'V002', name:'Ashok Leyland', plate:'MH02CD5678', type:'Truck', capacity:5000, odo:67200, status:'On Trip', region:'Pune', acqCost:1200000, revenue:380000 },
      { id:'V003', name:'Hero Splendor', plate:'MH03EF9012', type:'Bike', capacity:50, odo:8900, status:'Available', region:'Mumbai South', acqCost:85000, revenue:22000 },
      { id:'V004', name:'Force Traveller', plate:'MH04GH3456', type:'Van', capacity:1500, odo:34100, status:'In Shop', region:'Thane', acqCost:650000, revenue:95000 },
      { id:'V005', name:'Mahindra Bolero', plate:'MH05IJ7890', type:'Truck', capacity:1200, odo:22300, status:'Available', region:'Navi Mumbai', acqCost:900000, revenue:210000 },
    ],
    drivers: JSON.parse(localStorage.getItem('ff_drivers') || 'null') || [
      { id:'D001', name:'Alex Kumar', phone:'+91 98765 43210', lic:'MH012023001', expiry:'2026-08-15', cat:'Light (Van)', score:92, status:'On Duty', trips:45, completed:43 },
      { id:'D002', name:'Ravi Singh', phone:'+91 91234 56789', lic:'MH022022002', expiry:'2025-03-01', cat:'Heavy (Truck)', score:78, status:'On Duty', trips:62, completed:58 },
      { id:'D003', name:'Priya Patel', phone:'+91 87654 32109', lic:'MH032024003', expiry:'2027-11-20', cat:'Two-Wheeler (Bike)', score:95, status:'Off Duty', trips:23, completed:23 },
      { id:'D004', name:'Suresh Nair', phone:'+91 99887 65432', lic:'MH042021004', expiry:'2024-12-31', cat:'Heavy (Truck)', score:65, status:'Suspended', trips:38, completed:30 },
    ],
    trips: JSON.parse(localStorage.getItem('ff_trips') || 'null') || [
      { id:'T001', vehicleId:'V002', driverId:'D002', from:'Mumbai', to:'Pune', cargo:3200, desc:'Electronics', status:'Dispatched', date:'2025-02-10', revenue:18000 },
      { id:'T002', vehicleId:'V001', driverId:'D001', from:'Andheri', to:'Bandra', cargo:450, desc:'FMCG', status:'Completed', date:'2025-02-08', revenue:3500 },
      { id:'T003', vehicleId:'V003', driverId:'D003', from:'Dadar', to:'Worli', cargo:30, desc:'Documents', status:'Completed', date:'2025-02-07', revenue:800 },
      { id:'T004', vehicleId:'V005', driverId:'D001', from:'Navi Mumbai', to:'Thane', cargo:800, desc:'Auto Parts', status:'Draft', date:'2025-02-12', revenue:6000 },
      { id:'T005', vehicleId:'V001', driverId:'D002', from:'Mumbai', to:'Nashik', cargo:950, desc:'Textiles', status:'Cancelled', date:'2025-02-05', revenue:0 },
    ],
    maintenance: JSON.parse(localStorage.getItem('ff_maint') || 'null') || [
      { id:'M001', vehicleId:'V004', type:'Brake Service', cost:8500, tech:'Ram Auto Works', date:'2025-02-09', notes:'Front brake pads replaced', status:'Ongoing' },
      { id:'M002', vehicleId:'V002', type:'Oil Change', cost:1200, tech:'QuickLube', date:'2025-01-28', notes:'Engine oil + filter', status:'Completed' },
      { id:'M003', vehicleId:'V001', type:'Tyre Replacement', cost:6000, tech:'Ceat Dealer', date:'2025-01-20', notes:'2 rear tyres replaced', status:'Completed' },
    ],
    fuelLogs: JSON.parse(localStorage.getItem('ff_fuel') || 'null') || [
      { id:'F001', vehicleId:'V002', tripId:'T001', type:'Fuel', date:'2025-02-10', liters:45, cost:4950, km:350 },
      { id:'F002', vehicleId:'V001', tripId:'T002', type:'Fuel', date:'2025-02-08', liters:8, cost:880, km:150 },
      { id:'F003', vehicleId:'V003', tripId:'T003', type:'Fuel', date:'2025-02-07', liters:2, cost:220, km:40 },
      { id:'F004', vehicleId:'V001', tripId:'', type:'Toll', date:'2025-02-06', liters:0, cost:150, km:0 },
    ],
    activity: JSON.parse(localStorage.getItem('ff_activity') || 'null') || [
      { type:'done', date:'2025-02-10', title:'Trip T001 dispatched', sub:'V002 → Mumbai to Pune' },
      { type:'warn', date:'2025-02-09', title:'V004 sent to shop', sub:'Brake Service logged' },
      { type:'done', date:'2025-02-08', title:'Trip T002 completed', sub:'Alex Kumar · 150km' },
      { type:'warn', date:'2025-02-06', title:'License expiry alert', sub:'Suresh Nair — expired Dec 2024' },
    ]
  };

  function save() {
    localStorage.setItem('ff_vehicles', JSON.stringify(state.vehicles));
    localStorage.setItem('ff_drivers', JSON.stringify(state.drivers));
    localStorage.setItem('ff_trips', JSON.stringify(state.trips));
    localStorage.setItem('ff_maint', JSON.stringify(state.maintenance));
    localStorage.setItem('ff_fuel', JSON.stringify(state.fuelLogs));
    localStorage.setItem('ff_activity', JSON.stringify(state.activity));
  }

  function uid(prefix) { return prefix + Date.now().toString(36).toUpperCase().slice(-4); }
  function today() { return new Date().toISOString().split('T')[0]; }
  function addActivity(title, sub, type='done') {
    state.activity.unshift({ type, date: today(), title, sub });
    if (state.activity.length > 20) state.activity.pop();
    save();
  }
  function requireAuth(redirect = 'index.html') {
    const user = JSON.parse(sessionStorage.getItem('ff_user') || 'null');
    if (!user) { window.location.href = redirect; return null; }
    return user;
  }
  function setUser(user) {
    sessionStorage.setItem('ff_user', JSON.stringify(user));
    state.currentUser = user;
  }
  function logout() {
    sessionStorage.removeItem('ff_user');
    window.location.href = 'index.html';
  }

  return { state, save, uid, today, addActivity, requireAuth, setUser, logout };
})();
