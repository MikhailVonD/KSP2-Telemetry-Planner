/* KSP2 STOCK PARTS MASTER CATALOG DATABASE */
const KSP2_STOCK_PARTS = {
  // 1. COMMAND & CONTROL
  pod_mk1:             { name: 'Mk1 Command Pod (S / 1.25m)', cat: 'Command', mass: 0.8, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 25, stroke: '#38bdf8' },
  pod_mk1_3:           { name: 'Mk1-3 Command Pod (M / 2.5m)', cat: 'Command', mass: 2.72, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 32, stroke: '#38bdf8' },
  pod_mk3:             { name: 'Mk3 Cockpit (L / 3.75m)', cat: 'Command', mass: 3.5, isp: 0, thrust: 0, drag: 'Medium', w: 48, h: 40, stroke: '#38bdf8' },
  probe_hecs:          { name: 'Probodobodyne HECS (XS)', cat: 'Command', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 18, h: 12, stroke: '#38bdf8' },
  probe_hecs2:         { name: 'Probodobodyne HECS2 (S)', cat: 'Command', mass: 0.2, isp: 0, thrust: 0, drag: 'Low', w: 20, h: 15, stroke: '#38bdf8' },
  probe_okto:          { name: 'Probodobodyne OKTO (XS)', cat: 'Command', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 10, stroke: '#38bdf8' },
  probe_rovetok:       { name: 'RoveMate Rover Core (S)', cat: 'Command', mass: 0.15, isp: 0, thrust: 0, drag: 'Medium', w: 22, h: 14, stroke: '#38bdf8' },
  cupola_1:            { name: 'PPD-12 Cupola Module (M / 2.5m)', cat: 'Command', mass: 1.8, isp: 0, thrust: 0, drag: 'Medium', w: 40, h: 22, stroke: '#38bdf8' },

  // 2. FUEL TANKS
  flt100:              { name: 'FL-T100 Fuel Tank (S)', cat: 'Fuel Tank', mass: 0.56, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 15, stroke: '#38bdf8' },
  flt200:              { name: 'FL-T200 Fuel Tank (S)', cat: 'Fuel Tank', mass: 1.12, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 25, stroke: '#38bdf8' },
  flt400:              { name: 'FL-T400 Fuel Tank (S)', cat: 'Fuel Tank', mass: 2.25, isp: 0, thrust: 0, drag: 'Medium', w: 30, h: 40, stroke: '#38bdf8' },
  flt800:              { name: 'FL-T800 Fuel Tank (S)', cat: 'Fuel Tank', mass: 4.5, isp: 0, thrust: 0, drag: 'Medium', w: 32, h: 60, stroke: '#38bdf8' },
  rockomax16:          { name: 'Rockomax X200-16 (M)', cat: 'Fuel Tank', mass: 9.0, isp: 0, thrust: 0, drag: 'Medium', w: 45, h: 40, stroke: '#38bdf8' },
  rockomax32:          { name: 'Rockomax X200-32 (M)', cat: 'Fuel Tank', mass: 18.0, isp: 0, thrust: 0, drag: 'Medium', w: 45, h: 65, stroke: '#38bdf8' },
  rockomax64:          { name: 'Rockomax Jumbo-64 (M)', cat: 'Fuel Tank', mass: 36.0, isp: 0, thrust: 0, drag: 'High', w: 45, h: 90, stroke: '#38bdf8' },
  kerbodyne_s3_7200:   { name: 'Kerbodyne S3-7200 (L)', cat: 'Fuel Tank', mass: 40.5, isp: 0, thrust: 0, drag: 'High', w: 60, h: 50, stroke: '#38bdf8' },
  kerbodyne_s3_14400:  { name: 'Kerbodyne S3-14400 (L)', cat: 'Fuel Tank', mass: 81.0, isp: 0, thrust: 0, drag: 'High', w: 60, h: 80, stroke: '#38bdf8' },
  xenon_tank_sm:       { name: 'PB-X200 Xenon Tank (S)', cat: 'Fuel Tank', mass: 0.12, isp: 0, thrust: 0, drag: 'Low', w: 24, h: 20, stroke: '#38bdf8' },
  monoprop_flt20:      { name: 'FL-R25 Monoprop Tank (S)', cat: 'Fuel Tank', mass: 0.55, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 18, stroke: '#38bdf8' },

  // 3. ENGINES & PROPULSION
  flea_srb:            { name: 'RT-5 "Flea" SRB (S)', cat: 'Engine', mass: 1.5, isp: 165, thrust: 192, drag: 'High', w: 22, h: 25, stroke: '#4ade80' },
  hammer_srb:          { name: 'RT-10 "Hammer" SRB (S)', cat: 'Engine', mass: 3.56, isp: 195, thrust: 227, drag: 'High', w: 22, h: 35, stroke: '#4ade80' },
  thumper_srb:         { name: 'BACC "Thumper" SRB (S)', cat: 'Engine', mass: 7.65, isp: 210, thrust: 300, drag: 'High', w: 24, h: 50, stroke: '#4ade80' },
  terrier:             { name: 'LV-909 "Terrier" Vacuum (S)', cat: 'Engine', mass: 0.5, isp: 345, thrust: 60, drag: 'Low', w: 22, h: 22, stroke: '#4ade80' },
  swivel:              { name: 'LV-T45 "Swivel" Engine (S)', cat: 'Engine', mass: 1.5, isp: 320, thrust: 215, drag: 'Medium', w: 26, h: 30, stroke: '#4ade80' },
  reliant:             { name: 'LV-T30 "Reliant" Engine (S)', cat: 'Engine', mass: 1.25, isp: 310, thrust: 240, drag: 'Medium', w: 26, h: 28, stroke: '#4ade80' },
  poodle:              { name: 'RE-L10 "Poodle" Engine (M)', cat: 'Engine', mass: 1.75, isp: 350, thrust: 250, drag: 'Medium', w: 38, h: 28, stroke: '#4ade80' },
  mainsail:            { name: 'RE-M3 "Mainsail" Engine (M)', cat: 'Engine', mass: 6.0, isp: 310, thrust: 1500, drag: 'High', w: 42, h: 45, stroke: '#4ade80' },
  skipper:             { name: 'RE-I2 "Skipper" Engine (M)', cat: 'Engine', mass: 3.0, isp: 320, thrust: 650, drag: 'Medium', w: 38, h: 38, stroke: '#4ade80' },
  mammoth:             { name: 'S3 KS-25x4 "Mammoth" (L)', cat: 'Engine', mass: 15.0, isp: 315, thrust: 4000, drag: 'High', w: 58, h: 50, stroke: '#4ade80' },
  rhino:               { name: 'Kerbodyne KR-2L+ "Rhino" (L)', cat: 'Engine', mass: 9.0, isp: 340, thrust: 2000, drag: 'High', w: 54, h: 48, stroke: '#4ade80' },
  nerv:                { name: 'LV-N "Nerv" Atomic (S)', cat: 'Engine', mass: 3.0, isp: 800, thrust: 60, drag: 'Medium', w: 24, h: 35, stroke: '#4ade80' },
  dawn_ion:            { name: 'IX-6315 "Dawn" Ion Engine (XS)', cat: 'Engine', mass: 0.25, isp: 4200, thrust: 2, drag: 'Low', w: 16, h: 16, stroke: '#4ade80' },

  // 4. AERODYNAMICS
  fin_avr8:            { name: 'AV-R8 Winglet Fin (S)', cat: 'Aero', mass: 0.05, isp: 0, thrust: 0, drag: 'Medium', w: 38, h: 14, stroke: '#cbd5e1' },
  nosecone_125:        { name: '1.25m Aerodynamic Nosecone', cat: 'Aero', mass: 0.075, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 20, stroke: '#cbd5e1' },
  nosecone_250:        { name: '2.5m Aerodynamic Nosecone', cat: 'Aero', mass: 0.2, isp: 0, thrust: 0, drag: 'Low', w: 42, h: 28, stroke: '#cbd5e1' },

  // 5. THERMAL
  shield_125:          { name: '1.25m Heat Shield (S)', cat: 'Thermal', mass: 0.1, isp: 0, thrust: 0, drag: 'Medium', w: 30, h: 6, stroke: '#c084fc' },
  shield_250:          { name: '2.5m Heat Shield (M)', cat: 'Thermal', mass: 0.5, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 8, stroke: '#c084fc' },
  shield_inflatable:   { name: '10m Inflatable Shield (L)', cat: 'Thermal', mass: 1.5, isp: 0, thrust: 0, drag: 'High', w: 56, h: 12, stroke: '#c084fc' },

  // 6. COUPLING & DECOUPLERS
  decoupler_125:       { name: 'TD-12 Decoupler (1.25m)', cat: 'Coupling', mass: 0.04, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 5, stroke: '#f87171' },
  decoupler_250:       { name: 'TD-25 Decoupler (2.5m)', cat: 'Coupling', mass: 0.09, isp: 0, thrust: 0, drag: 'Low', w: 42, h: 6, stroke: '#f87171' },
  radial_decoupler:    { name: 'TT-38K Radial Decoupler', cat: 'Coupling', mass: 0.025, isp: 0, thrust: 0, drag: 'Low', w: 12, h: 20, stroke: '#f87171' },

  // 7. STRUCTURAL
  strut_octo:          { name: 'Cubic Octagonal Strut', cat: 'Structural', mass: 0.001, isp: 0, thrust: 0, drag: 'Negligible', w: 10, h: 10, stroke: '#cbd5e1' },
  truss_girder:        { name: 'Modular Girder Segment', cat: 'Structural', mass: 0.125, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 30, stroke: '#cbd5e1' },

  // 8. PAYLOAD
  fairing_125:         { name: 'AE-FF1 Payload Fairing (1.25m)', cat: 'Payload', mass: 0.075, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 35, stroke: '#fbbf24' },
  fairing_250:         { name: 'AE-FF2 Payload Fairing (2.5m)', cat: 'Payload', mass: 0.175, isp: 0, thrust: 0, drag: 'Low', w: 42, h: 50, stroke: '#fbbf24' },

  // 9. GROUND & GEAR
  legs_heavy:          { name: 'Heavy Landing Gear (M)', cat: 'Ground', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 40, h: 20, stroke: '#cbd5e1' },
  legs_micro:          { name: 'LT-1 Micro Landing Struts', cat: 'Ground', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 20, h: 15, stroke: '#cbd5e1' },

  // 10. CONTROL & RCS
  rcs_block:           { name: 'RV-105 RCS Thruster Block', cat: 'Control', mass: 0.05, isp: 240, thrust: 1, drag: 'Low', w: 12, h: 12, stroke: '#38bdf8' },
  reaction_wheel:      { name: 'Small Inline Reaction Wheel', cat: 'Control', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 10, stroke: '#38bdf8' },

  // 11. ELECTRICAL
  solar_ox4w:          { name: 'OX-4W Solar Panel (XS)', cat: 'Electrical', mass: 0.04, isp: 0, thrust: 0, drag: 'Negligible', w: 12, h: 18, stroke: '#fbbf24' },
  rtg_pb:              { name: 'PB-RTG Generator (XS)', cat: 'Electrical', mass: 0.08, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 14, stroke: '#fbbf24' },
  battery_z1k:         { name: 'Z-1k Rechargeable Battery Pack', cat: 'Electrical', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 8, stroke: '#fbbf24' },

  // 12. COMMUNICATION & UTILITY
  antenna_hg55:        { name: 'HG-55 High Gain Antenna', cat: 'Communication', mass: 0.075, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 20, stroke: '#fbbf24' },
  parachute_m1:        { name: 'Mk16 Parachute (S)', cat: 'Utility', mass: 0.1, isp: 0, thrust: 0, drag: 'High', w: 18, h: 10, stroke: '#fbbf24' },
// --- ADDITIONAL COMMAND & CONTROL ---
  lander_mk1:          { name: 'Mk1 Lander Can (S / 1.25m)', cat: 'Command', mass: 0.66, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 22, stroke: '#38bdf8' },
  probe_rover_lg:      { name: 'RoveMate Heavy Core (M / 2.5m)', cat: 'Command', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 40, h: 18, stroke: '#38bdf8' },
  probe_qbe:            { name: 'Probodobodyne QBE (XS)', cat: 'Command', mass: 0.02, isp: 0, thrust: 0, drag: 'Low', w: 12, h: 12, stroke: '#38bdf8' },

  // --- ADDITIONAL FUEL TANKS ---
  fuel_mk2_short:      { name: 'Mk2 Liquid Fuel Tank Short (Flat)', cat: 'Fuel Tank', mass: 1.4, isp: 0, thrust: 0, drag: 'Low', w: 36, h: 28, stroke: '#38bdf8' },
  fuel_mk2_long:       { name: 'Mk2 Liquid Fuel Tank Long (Flat)', cat: 'Fuel Tank', mass: 2.8, isp: 0, thrust: 0, drag: 'Low', w: 36, h: 55, stroke: '#38bdf8' },
  fuel_mk3_short:      { name: 'Mk3 Liquid Fuel Tank Short (L)', cat: 'Fuel Tank', mass: 12.8, isp: 0, thrust: 0, drag: 'Medium', w: 52, h: 45, stroke: '#38bdf8' },
  fuel_hydrogen_sm:    { name: 'H2-100 Liquid Hydrogen Tank (S)', cat: 'Fuel Tank', mass: 0.25, isp: 0, thrust: 0, drag: 'Low', w: 30, h: 25, stroke: '#38bdf8' },
  fuel_hydrogen_lg:    { name: 'H2-800 Liquid Hydrogen Tank (M)', cat: 'Fuel Tank', mass: 1.2, isp: 0, thrust: 0, drag: 'Medium', w: 45, h: 60, stroke: '#38bdf8' },

  // --- ADDITIONAL ENGINES & PROPULSION ---
  ant_engine:          { name: 'LV-1 "Ant" Micro Engine (XS)', cat: 'Engine', mass: 0.02, isp: 315, thrust: 2, drag: 'Low', w: 10, h: 10, stroke: '#4ade80' },
  spider_engine:       { name: 'LV-1R "Spider" Radial Engine (XS)', cat: 'Engine', mass: 0.02, isp: 290, thrust: 2, drag: 'Low', w: 10, h: 10, stroke: '#4ade80' },
  twitch_engine:       { name: '24-77 "Twitch" Radial Engine (S)', cat: 'Engine', mass: 0.08, isp: 290, thrust: 16, drag: 'Low', w: 12, h: 14, stroke: '#4ade80' },
  vector_engine:       { name: 'KS-25 "Vector" Engine (S)', cat: 'Engine', mass: 4.0, isp: 315, thrust: 1000, drag: 'High', w: 28, h: 32, stroke: '#4ade80' },
  aerospike_engine:    { name: 'T-1 Toroidal "Aerospike" (S)', cat: 'Engine', mass: 1.0, isp: 340, thrust: 180, drag: 'Medium', w: 28, h: 20, stroke: '#4ade80' },
  whiplash_jet:        { name: 'J-404 "Whiplash" Turbojet (S)', cat: 'Engine', mass: 1.8, isp: 4000, thrust: 130, drag: 'Medium', w: 30, h: 36, stroke: '#4ade80' },
  rapier_engine:       { name: 'CR-7 R.A.P.I.E.R. Hybrid (S)', cat: 'Engine', mass: 2.0, isp: 305, thrust: 180, drag: 'Medium', w: 30, h: 38, stroke: '#4ade80' },

  // --- ADDITIONAL COUPLING & STRUCTURAL ---
  docking_sr:          { name: 'Clamp-O-Tron Sr. Port (M / 2.5m)', cat: 'Coupling', mass: 0.2, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 12, stroke: '#f87171' },
  decoupler_radial_hd: { name: 'Hydraulic Detachment Manifold', cat: 'Coupling', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 16, h: 32, stroke: '#f87171' },
  adapter_25_125:      { name: 'Rockomax Brand Adapter (2.5m to 1.25m)', cat: 'Structural', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 38, h: 20, stroke: '#cbd5e1' },
  adapter_375_25:      { name: 'Kerbodyne ADTP-2-3 (3.75m to 2.5m)', cat: 'Structural', mass: 0.2, isp: 0, thrust: 0, drag: 'Medium', w: 52, h: 25, stroke: '#cbd5e1' },

  // --- ADDITIONAL UTILITY & SCIENCE ---
  ladder_telescopic:   { name: 'Telus-LV Mobility Enhancer', cat: 'Utility', mass: 0.005, isp: 0, thrust: 0, drag: 'Negligible', w: 8, h: 24, stroke: '#fbbf24' },
  light_spot:          { name: 'Illuminator Mk1 Spotlight', cat: 'Utility', mass: 0.015, isp: 0, thrust: 0, drag: 'Negligible', w: 10, h: 10, stroke: '#fbbf24' },
  radiator_sm:         { name: 'Radiator Panel 1x1', cat: 'Thermal', mass: 0.005, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 14, stroke: '#c084fc' },
  radiator_folding:    { name: 'Thermal Control System (Medium)', cat: 'Thermal', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 30, stroke: '#c084fc' },
// --- ADDITIONAL STRUCTURAL & ADAPTERS ---
  truss_girder_lg:     { name: 'Modular Girder Segment XL', cat: 'Structural', mass: 0.375, isp: 0, thrust: 0, drag: 'Medium', w: 20, h: 50, stroke: '#cbd5e1' },
  adapter_mk2_125:     { name: 'Mk2 to 1.25m Adapter', cat: 'Structural', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 34, h: 22, stroke: '#cbd5e1' },
  adapter_mk3_25:      { name: 'Mk3 to 2.5m Adapter', cat: 'Structural', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 50, h: 30, stroke: '#cbd5e1' },
  hub_octo:            { name: 'Multidirectional Octo-Hub', cat: 'Structural', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 16, stroke: '#cbd5e1' },

  // --- ADDITIONAL PAYLOAD & SERVICE BAYS ---
  service_bay_250:     { name: 'Service Bay (2.5m)', cat: 'Payload', mass: 0.3, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 28, stroke: '#fbbf24' },
  fairing_375:         { name: 'AE-FF3 Payload Fairing (3.75m)', cat: 'Payload', mass: 0.35, isp: 0, thrust: 0, drag: 'High', w: 58, h: 70, stroke: '#fbbf24' },
  cargo_bay_mk2:       { name: 'Mk2 Cargo Bay Short', cat: 'Payload', mass: 0.5, isp: 0, thrust: 0, drag: 'Medium', w: 36, h: 35, stroke: '#fbbf24' },

  // --- ADDITIONAL COMMUNICATION & SCIENCE ---
  antenna_88_88:       { name: 'Communicotron 88-88 High-Gain', cat: 'Communication', mass: 0.1, isp: 0, thrust: 0, drag: 'Medium', w: 22, h: 25, stroke: '#fbbf24' },
  antenna_dts_m1:      { name: 'DTS-M1 Folding Antenna', cat: 'Communication', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 18, stroke: '#fbbf24' },
  sensor_thermometer:  { name: '2HOT Thermometer', cat: 'Utility', mass: 0.005, isp: 0, thrust: 0, drag: 'Negligible', w: 8, h: 8, stroke: '#fbbf24' },
  sensor_barometer:    { name: 'PresMat Barometer', cat: 'Utility', mass: 0.005, isp: 0, thrust: 0, drag: 'Negligible', w: 8, h: 8, stroke: '#fbbf24' },
  science_jr:          { name: 'SC-9001 Science Jr. Materials Lab', cat: 'Utility', mass: 0.2, isp: 0, thrust: 0, drag: 'Low', w: 26, h: 22, stroke: '#fbbf24' },

  // --- ADDITIONAL GROUND & WHEELS ---
  wheel_rover_lg:      { name: 'RoveMax Model XL3 Heavy Wheel', cat: 'Ground', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 24, h: 24, stroke: '#cbd5e1' },
  gear_airplane_sm:    { name: 'LY-10 Small Airplane Landing Gear', cat: 'Ground', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 18, stroke: '#cbd5e1' },
// --- ADDITIONAL HEAVY ENGINES & PROPULSION ---
  engine_twin_boar:    { name: 'LFB KR-1x2 "Twin-Boar" (M)', cat: 'Engine', mass: 10.5, isp: 300, thrust: 2000, drag: 'High', w: 45, h: 65, stroke: '#4ade80' },
  engine_cuber:        { name: 'S3 KS-25 "Vector" Cluster (L)', cat: 'Engine', mass: 12.0, isp: 315, thrust: 3200, drag: 'High', w: 56, h: 45, stroke: '#4ade80' },
  engine_dart:         { name: 'T-1 Toroidal "Aerospike" (S)', cat: 'Engine', mass: 1.0, isp: 340, thrust: 180, drag: 'Medium', w: 26, h: 18, stroke: '#4ade80' },
  engine_panther:      { name: 'J-20 "Panther" Afterburning Jet', cat: 'Engine', mass: 1.2, isp: 9000, thrust: 130, drag: 'Medium', w: 28, h: 32, stroke: '#4ade80' },
  engine_goliath:      { name: 'J-X4 "Goliath" Turbofan', cat: 'Engine', mass: 4.5, isp: 12600, thrust: 320, drag: 'High', w: 48, h: 55, stroke: '#4ade80' },

  // --- ADDITIONAL LARGE & XL FUEL TANKS ---
  fuel_s4_1:           { name: 'Kerbodyne S4-12800 Tank (XL / 5m)', cat: 'Fuel Tank', mass: 72.0, isp: 0, thrust: 0, drag: 'High', w: 72, h: 50, stroke: '#38bdf8' },
  fuel_s4_2:           { name: 'Kerbodyne S4-25600 Tank (XL / 5m)', cat: 'Fuel Tank', mass: 144.0, isp: 0, thrust: 0, drag: 'High', w: 72, h: 90, stroke: '#38bdf8' },
  monoprop_flt200:     { name: 'Stratus-V Round Monoprop Tank', cat: 'Fuel Tank', mass: 0.075, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 14, stroke: '#38bdf8' },
  monoprop_flt400:     { name: 'Stratus-V Cylindrical Monoprop Tank', cat: 'Fuel Tank', mass: 0.15, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 22, stroke: '#38bdf8' },

  // --- ADDITIONAL STRUCTURAL & ADAPTERS ---
  adapter_s4_s3:       { name: 'Kerbodyne S4 to S3 Adapter (5m to 3.75m)', cat: 'Structural', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 68, h: 24, stroke: '#cbd5e1' },
  adapter_flat_25:     { name: 'Flat Structural Adapter (2.5m)', cat: 'Structural', mass: 0.04, isp: 0, thrust: 0, drag: 'Low', w: 42, h: 6, stroke: '#cbd5e1' },
  truss_hub_xl:        { name: 'Large Structural Hub (2.5m)', cat: 'Structural', mass: 0.25, isp: 0, thrust: 0, drag: 'Medium', w: 32, h: 32, stroke: '#cbd5e1' },

  // --- ADDITIONAL UTILITY, POWER & COMMUNICATON ---
  battery_z4k:         { name: 'Z-4K Rechargeable Battery Bank (M)', cat: 'Electrical', mass: 0.2, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 10, stroke: '#fbbf24' },
  antenna_ra2:         { name: 'RA-2 Relay Antenna (S)', cat: 'Communication', mass: 0.15, isp: 0, thrust: 0, drag: 'Medium', w: 20, h: 22, stroke: '#fbbf24' },
  antenna_ra15:        { name: 'RA-15 Relay Antenna (M)', cat: 'Communication', mass: 0.5, isp: 0, thrust: 0, drag: 'Medium', w: 32, h: 32, stroke: '#fbbf24' },
  antenna_ra100:       { name: 'RA-100 Relay Antenna (L)', cat: 'Communication', mass: 1.5, isp: 0, thrust: 0, drag: 'High', w: 48, h: 48, stroke: '#fbbf24' },
  drill_ore:           { name: '"Drill-O-Matic" Mining Excavator', cat: 'Utility', mass: 1.25, isp: 0, thrust: 0, drag: 'High', w: 22, h: 45, stroke: '#fbbf24' },
  converter_isru:      { name: 'Convert-O-Matic 250 ISRU Refinery', cat: 'Utility', mass: 4.25, isp: 0, thrust: 0, drag: 'High', w: 42, h: 50, stroke: '#fbbf24' },
// --- ADDITIONAL SPACEPLANE & AVIATION ---
  cockpit_mk2:         { name: 'Mk2 Inline Cockpit (Flat)', cat: 'Command', mass: 1.0, isp: 0, thrust: 0, drag: 'Low', w: 36, h: 30, stroke: '#38bdf8' },
  intake_shock_cone:   { name: 'Shock Cone Intake (1.25m)', cat: 'Aero', mass: 0.025, isp: 0, thrust: 0, drag: 'Low', w: 28, h: 18, stroke: '#cbd5e1' },
  intake_ram_air:      { name: 'Ram Air Intake (1.25m)', cat: 'Aero', mass: 0.01, isp: 0, thrust: 0, drag: 'Low', w: 28, h: 14, stroke: '#cbd5e1' },
  wing_swept_sm:       { name: 'Swept Wing Type A', cat: 'Aero', mass: 0.05, isp: 0, thrust: 0, drag: 'Medium', w: 45, h: 12, stroke: '#cbd5e1' },
  elevon_mk2:          { name: 'Elevon 4 Control Surface', cat: 'Aero', mass: 0.02, isp: 0, thrust: 0, drag: 'Low', w: 24, h: 8, stroke: '#cbd5e1' },

  // --- ADDITIONAL DOCKING & DECOUPLING ---
  docking_inline_mk2:  { name: 'Mk2 Inline Docking Port', cat: 'Coupling', mass: 0.3, isp: 0, thrust: 0, drag: 'Low', w: 36, h: 22, stroke: '#f87171' },
  decoupler_s4:        { name: 'TD-50 Decoupler (XL / 5m)', cat: 'Coupling', mass: 0.35, isp: 0, thrust: 0, drag: 'High', w: 72, h: 10, stroke: '#f87171' },
  sepratron_srb:       { name: 'Sepratron I Solid Booster (XS)', cat: 'Engine', mass: 0.0125, isp: 154, thrust: 18, drag: 'Low', w: 8, h: 12, stroke: '#4ade80' },

  // --- ADDITIONAL STRUCTURAL & TRUSSES ---
  girder_adapter:      { name: 'Girder Adapter Plate', cat: 'Structural', mass: 0.002, isp: 0, thrust: 0, drag: 'Negligible', w: 12, h: 8, stroke: '#cbd5e1' },
  adapter_engine_375:  { name: 'Engine Mount Plate (3.75m Quad)', cat: 'Structural', mass: 0.2, isp: 0, thrust: 0, drag: 'Medium', w: 58, h: 16, stroke: '#cbd5e1' },

  // --- ADDITIONAL SCIENCE & UTILITY ---
  science_gargantua:   { name: 'Gargantua Magnetometer Boom', cat: 'Utility', mass: 0.05, isp: 0, thrust: 0, drag: 'Low', w: 10, h: 35, stroke: '#fbbf24' },
  sensor_seismometer:  { name: 'Seismic Accelerometer Sensor', cat: 'Utility', mass: 0.005, isp: 0, thrust: 0, drag: 'Negligible', w: 8, h: 8, stroke: '#fbbf24' },
  sensor_gravimeter:   { name: 'GRAVMAX Negative Gravioli Detector', cat: 'Utility', mass: 0.005, isp: 0, thrust: 0, drag: 'Negligible', w: 8, h: 8, stroke: '#fbbf24' },
  light_flood:         { name: 'Illuminator Mk2 Wide Floodlight', cat: 'Utility', mass: 0.015, isp: 0, thrust: 0, drag: 'Negligible', w: 10, h: 10, stroke: '#fbbf24' },
// --- ADDITIONAL SPECIALIZED CONTROL & PROPORTION ---
  rcs_linear:          { name: 'Place-Anywhere 7 Linear RCS Thruster', cat: 'Control', mass: 0.03, isp: 240, thrust: 2, drag: 'Low', w: 10, h: 10, stroke: '#38bdf8' },
  rcs_vernor:          { name: 'Vernor Engine (LFO RCS / High Thrust)', cat: 'Control', mass: 0.08, isp: 260, thrust: 12, drag: 'Low', w: 14, h: 14, stroke: '#38bdf8' },
  engine_puffer:       { name: 'O-10 "Puffer" Monopropellant Engine', cat: 'Engine', mass: 0.09, isp: 250, thrust: 20, drag: 'Low', w: 14, h: 14, stroke: '#4ade80' },

  // --- ADDITIONAL PROBES & ADVANCED COMMAND ---
  probe_cube:          { name: 'Probodobodyne RoveMate (XS)', cat: 'Command', mass: 0.04, isp: 0, thrust: 0, drag: 'Low', w: 14, h: 14, stroke: '#38bdf8' },
  probe_mpo:           { name: 'MPO Probe Core (S / Hexagonal)', cat: 'Command', mass: 0.12, isp: 0, thrust: 0, drag: 'Low', w: 22, h: 12, stroke: '#38bdf8' },
  probe_mtok:          { name: 'MTOK Orbital Station Core (M)', cat: 'Command', mass: 0.5, isp: 0, thrust: 0, drag: 'Medium', w: 40, h: 20, stroke: '#38bdf8' },

  // --- ADDITIONAL ADVANCED FUEL TANKS ---
  fuel_methalox_xs:    { name: 'FL-m 10 Methalox Tank (XS)', cat: 'Fuel Tank', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 12, stroke: '#38bdf8' },
  fuel_methalox_s4:    { name: 'Kerbodyne S4-51200 Giant Methalox Tank (XL)', cat: 'Fuel Tank', mass: 288.0, isp: 0, thrust: 0, drag: 'High', w: 72, h: 120, stroke: '#38bdf8' },
  xenon_tank_radial:   { name: 'PB-X50R Radial Xenon Gas Tank', cat: 'Fuel Tank', mass: 0.03, isp: 0, thrust: 0, drag: 'Negligible', w: 12, h: 12, stroke: '#38bdf8' },

  // --- ADDITIONAL UTILITY & CARGO ---
  cargo_bay_mk3_sm:    { name: 'Mk3 Cargo Bay Short (L)', cat: 'Payload', mass: 2.0, isp: 0, thrust: 0, drag: 'High', w: 52, h: 40, stroke: '#fbbf24' },
  cargo_bay_mk3_lg:    { name: 'Mk3 Cargo Bay Long (L)', cat: 'Payload', mass: 4.0, isp: 0, thrust: 0, drag: 'High', w: 52, h: 80, stroke: '#fbbf24' },
  rover_chassis:       { name: 'Modular Rover Frame Chassis', cat: 'Structural', mass: 0.08, isp: 0, thrust: 0, drag: 'Low', w: 28, h: 10, stroke: '#cbd5e1' },
// --- ADDITIONAL INTERSTELLAR & ADVANCED PROPULSION ---
  engine_orion:        { name: 'Pulse-Detonation Orion Engine (XL)', cat: 'Engine', mass: 18.0, isp: 12000, thrust: 8000, drag: 'High', w: 72, h: 80, stroke: '#4ade80' },
  engine_swerv:        { name: 'SWERV Nuclear Thermal Rocket (M)', cat: 'Engine', mass: 4.5, isp: 900, thrust: 220, drag: 'High', w: 42, h: 48, stroke: '#4ade80' },
  engine_ion_heavy:    { name: 'IX-8240 Cluster Ion Engine (M)', cat: 'Engine', mass: 1.2, isp: 4500, thrust: 18, drag: 'Medium', w: 38, h: 28, stroke: '#4ade80' },

  // --- ADDITIONAL DEEP SPACE & NUCLEAR POWER ---
  nuclear_reactor_sm:  { name: 'NFE-1 Fission Power Reactor (S)', cat: 'Electrical', mass: 0.8, isp: 0, thrust: 0, drag: 'Medium', w: 28, h: 30, stroke: '#fbbf24' },
  nuclear_reactor_lg:  { name: 'NFE-3 Heavy Fission Reactor (M)', cat: 'Electrical', mass: 3.2, isp: 0, thrust: 0, drag: 'High', w: 42, h: 50, stroke: '#fbbf24' },

  // --- ADDITIONAL HABITAT & STATION MODULES ---
  station_hitchhiker:  { name: 'PPD-10 Hitchhiker Storage Container', cat: 'Utility', mass: 2.5, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 36, stroke: '#fbbf24' },
  station_lab:         { name: 'Mobile Processing Lab MPL-LG-2', cat: 'Utility', mass: 3.5, isp: 0, thrust: 0, drag: 'Medium', w: 42, h: 55, stroke: '#fbbf24' },
  habitat_expandable:  { name: 'Inflatable Deep-Space Habitat (M)', cat: 'Utility', mass: 1.8, isp: 0, thrust: 0, drag: 'Medium', w: 40, h: 40, stroke: '#fbbf24' },

  // --- ADDITIONAL TRUSSES & STRUCTURAL HARDWARE ---
  truss_spine_xl:      { name: 'Giga Truss Spine Segment (XL)', cat: 'Structural', mass: 0.8, isp: 0, thrust: 0, drag: 'Medium', w: 32, h: 80, stroke: '#cbd5e1' },
  adapter_quad_engine: { name: 'S3 Quad Engine Mount Plate (3.75m)', cat: 'Structural', mass: 0.25, isp: 0, thrust: 0, drag: 'Medium', w: 58, h: 18, stroke: '#cbd5e1' },
// --- ADDITIONAL SCIENCE SENSORS & SCANNERS ---
  scanner_resource_sm: { name: 'M4453 Resource Survey Scanner', cat: 'Utility', mass: 0.1, isp: 0, thrust: 0, drag: 'Low', w: 20, h: 20, stroke: '#fbbf24' },
  scanner_resource_lg: { name: 'M700 Orbital Survey Scanner', cat: 'Utility', mass: 0.25, isp: 0, thrust: 0, drag: 'Medium', w: 32, h: 32, stroke: '#fbbf24' },
  sensor_atmosphere:   { name: 'Atmosphere Sensor "Atmosphere-Analysis"', cat: 'Utility', mass: 0.01, isp: 0, thrust: 0, drag: 'Negligible', w: 10, h: 10, stroke: '#fbbf24' },

  // --- ADDITIONAL LANDING GEAR & LEGS ---
  legs_medium:         { name: 'LT-2 Medium Landing Strut', cat: 'Ground', mass: 0.1, isp: 0, thrust: 0, drag: 'Medium', w: 28, h: 22, stroke: '#cbd5e1' },
  gear_airplane_md:    { name: 'LY-35 Medium Airplane Gear', cat: 'Ground', mass: 0.15, isp: 0, thrust: 0, drag: 'Medium', w: 22, h: 25, stroke: '#cbd5e1' },
  wheel_rover_md:      { name: 'RoveMax Model M1 Wheel', cat: 'Ground', mass: 0.075, isp: 0, thrust: 0, drag: 'Low', w: 16, h: 16, stroke: '#cbd5e1' },

  // --- ADDITIONAL UTILITY & HARDWARE ---
  launch_clamp:        { name: 'TT18-A Launch Stability Ground Clamp', cat: 'Structural', mass: 0.1, isp: 0, thrust: 0, drag: 'Negligible', w: 30, h: 60, stroke: '#cbd5e1' },
  flag_holder:         { name: 'Plaque & Flag Mounting Assembly', cat: 'Utility', mass: 0.001, isp: 0, thrust: 0, drag: 'Negligible', w: 6, h: 6, stroke: '#fbbf24' },
// --- FINAL UTILITY, DOCKING & ADAPTERS ---
  docking_xl:          { name: 'Clamp-O-Tron XL Port (L / 3.75m)', cat: 'Coupling', mass: 0.4, isp: 0, thrust: 0, drag: 'Medium', w: 58, h: 14, stroke: '#f87171' },
  adapter_s3_s2:       { name: 'Rockomax Brand Adapter 02 (3.75m to 2.5m)', cat: 'Structural', mass: 0.15, isp: 0, thrust: 0, drag: 'Low', w: 48, h: 20, stroke: '#cbd5e1' },
  parachute_main_radial: { name: 'Mk12-R Radial Main Chute', cat: 'Utility', mass: 0.1, isp: 0, thrust: 0, drag: 'High', w: 16, h: 12, stroke: '#fbbf24' },
  antenna_direct_xl:   { name: 'Communotron HG-55 Direct Dish (L)', cat: 'Communication', mass: 0.2, isp: 0, thrust: 0, drag: 'Medium', w: 28, h: 28, stroke: '#fbbf24' },
  rcs_heavy_block:     { name: 'Heavy Vernier RCS Thruster Pod', cat: 'Control', mass: 0.12, isp: 260, thrust: 16, drag: 'Medium', w: 18, h: 18, stroke: '#38bdf8' }
};