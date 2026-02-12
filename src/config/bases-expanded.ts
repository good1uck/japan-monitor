// Japan-focused Military Bases
// Includes: US bases in Japan, JSDF bases, US bases in South Korea/Guam/Pacific,
// and key regional bases relevant to Japan's security environment
//
// Sources: DoD Base Structure Report, JSDF official data, USFJ

import type { MilitaryBase } from '@/types';

export const MILITARY_BASES_EXPANDED: MilitaryBase[] = [
  // === US FORCES JAPAN (USFJ) ===
  // Navy
  { id: 'yokosuka_naval', name: 'Fleet Activities Yokosuka', lat: 35.2836, lon: 139.667, type: 'us-nato', country: 'Japan', arm: 'Navy', status: 'active', description: 'US 7th Fleet HQ. Carrier Strike Group 5 homeport (USS Ronald Reagan).' },
  { id: 'sasebo_naval', name: 'Fleet Activities Sasebo', lat: 33.1592, lon: 129.723, type: 'us-nato', country: 'Japan', arm: 'Navy', status: 'active', description: 'Amphibious Ready Group. Forward-deployed naval forces.' },
  { id: 'atsugi_nas', name: 'Naval Air Facility Atsugi', lat: 35.4567, lon: 139.450, type: 'us-nato', country: 'Japan', arm: 'Navy', status: 'active', description: 'Carrier Air Wing 5. Maritime patrol aircraft.' },
  { id: 'okinawa_fleet', name: 'Fleet Activities Okinawa', lat: 26.5043, lon: 127.997, type: 'us-nato', country: 'Japan', arm: 'Navy', status: 'active', description: 'White Beach Naval Facility. Amphibious operations support.' },
  // Air Force
  { id: 'kadena_ab', name: 'Kadena Air Base', lat: 26.3545, lon: 127.766, type: 'us-nato', country: 'Japan', arm: 'Air Force', status: 'active', description: 'Largest US air base in Pacific. 18th Wing. F-15C/D, KC-135, E-3 AWACS.' },
  { id: 'misawa_ab', name: 'Misawa Air Base', lat: 40.6868, lon: 141.390, type: 'us-nato', country: 'Japan', arm: 'Air Force', status: 'active', description: '35th Fighter Wing. F-16. Joint US-JASDF base.' },
  { id: 'yokota_ab', name: 'Yokota Air Base', lat: 35.7494, lon: 139.347, type: 'us-nato', country: 'Japan', arm: 'Air Force', status: 'active', description: 'USFJ HQ. 374th Airlift Wing. C-130J, UH-1N.' },
  // Army
  { id: 'camp_zama', name: 'Camp Zama', lat: 35.4889, lon: 139.389, type: 'us-nato', country: 'Japan', arm: 'Army', status: 'active', description: 'US Army Japan HQ. I Corps Forward.' },
  { id: 'torii_station', name: 'Torii Station', lat: 26.3360, lon: 127.741, type: 'us-nato', country: 'Japan', arm: 'Army', status: 'active', description: '10th Support Group. Green Berets, 1st SFG.' },
  // Marines (Okinawa)
  { id: 'camp_butler', name: 'MCB Camp Smedley D. Butler', lat: 26.4843, lon: 127.955, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: 'III Marine Expeditionary Force HQ. Largest USMC presence in Pacific.' },
  { id: 'camp_courtney', name: 'Camp Courtney', lat: 26.3761, lon: 127.859, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: 'III MEF HQ. 3rd Marine Division.' },
  { id: 'camp_foster', name: 'Camp Foster', lat: 26.3329, lon: 127.767, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: 'Marine Corps Installations Pacific HQ.' },
  { id: 'camp_hansen', name: 'Camp Hansen', lat: 26.4480, lon: 127.874, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: '3rd Marine Division units. Jungle warfare training.' },
  { id: 'camp_schwab', name: 'Camp Schwab', lat: 26.5289, lon: 127.938, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: '4th Marines. Futenma Replacement Facility (Henoko).' },
  { id: 'camp_kinser', name: 'Camp Kinser', lat: 26.3370, lon: 127.734, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: '3rd Marine Logistics Group. Supply/logistics hub.' },
  { id: 'mcas_futenma', name: 'MCAS Futenma', lat: 26.2743, lon: 127.756, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: '1st Marine Aircraft Wing. MV-22 Osprey, CH-53E. Controversial urban location.' },
  { id: 'camp_fuji', name: 'Camp Fuji', lat: 35.3171, lon: 138.933, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: 'Combined Arms Training Center. Live-fire ranges.' },
  // Marines (Iwakuni)
  { id: 'mcas_iwakuni', name: 'MCAS Iwakuni', lat: 34.1469, lon: 132.236, type: 'us-nato', country: 'Japan', arm: 'Marines', status: 'active', description: 'MAG-12. F-35B Lightning II. Carrier air wing forward base.' },

  // === JAPAN SELF-DEFENSE FORCES (JSDF) ===
  // GSDF (Ground)
  { id: 'ichigaya', name: 'Ichigaya (MOD HQ)', lat: 35.6936, lon: 139.727, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Ministry of Defense HQ. Joint Staff Office.' },
  { id: 'camp_asaka', name: 'Camp Asaka', lat: 35.7855, lon: 139.604, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Eastern Army HQ. 1st Division.' },
  { id: 'camp_itami', name: 'Camp Itami', lat: 34.7895, lon: 135.397, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Middle Army HQ. 3rd Division.' },
  { id: 'camp_kengun', name: 'Camp Kengun', lat: 32.7768, lon: 130.746, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Western Army HQ. Amphibious Rapid Deployment Brigade.' },
  { id: 'camp_makomanai', name: 'Camp Makomanai', lat: 43.0122, lon: 141.341, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Northern Army HQ. 7th Division (armored).' },
  { id: 'camp_sendai', name: 'Camp Sendai', lat: 38.2533, lon: 140.849, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Northeastern Army HQ. 6th Division.' },
  { id: 'camp_naha', name: 'Camp Naha', lat: 26.1960, lon: 127.671, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: '15th Brigade. Okinawa garrison.' },
  { id: 'camp_yonaguni', name: 'Yonaguni Garrison', lat: 24.4590, lon: 122.978, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Coastal surveillance unit. Westernmost JSDF base, near Taiwan.' },
  { id: 'camp_amami', name: 'Amami Garrison', lat: 28.4305, lon: 129.510, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Missile battery. Southwest island defense.' },
  { id: 'camp_miyako', name: 'Miyakojima Garrison', lat: 24.7832, lon: 125.279, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Anti-ship/anti-air missiles. Key first island chain position.' },
  { id: 'camp_ishigaki', name: 'Ishigaki Garrison', lat: 24.3656, lon: 124.155, type: 'japan', country: 'Japan', arm: 'GSDF', status: 'active', description: 'Anti-ship missiles. Near Senkaku Islands.' },
  // ASDF (Air)
  { id: 'jasdf_naha', name: 'Naha Air Base', lat: 26.1956, lon: 127.646, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '9th Air Wing. F-15J. Southwest air defense.' },
  { id: 'jasdf_komatsu', name: 'Komatsu Air Base', lat: 36.3946, lon: 136.407, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '6th Air Wing. F-15J. Japan Sea side intercepts.' },
  { id: 'jasdf_chitose', name: 'Chitose Air Base', lat: 42.7944, lon: 141.666, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '2nd Air Wing. F-15J. Northern air defense vs Russia.' },
  { id: 'jasdf_hyakuri', name: 'Hyakuri Air Base', lat: 36.1815, lon: 140.415, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '7th Air Wing. F-2. Capital area defense.' },
  { id: 'jasdf_tsuiki', name: 'Tsuiki Air Base', lat: 33.6846, lon: 131.040, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '8th Air Wing. F-2. Western/Korean peninsula response.' },
  { id: 'jasdf_nyutabaru', name: 'Nyutabaru Air Base', lat: 32.0838, lon: 131.451, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: '5th Air Wing. F-15J. Southern approach defense.' },
  { id: 'jasdf_hamamatsu', name: 'Hamamatsu Air Base', lat: 34.7504, lon: 137.703, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: 'Air Defense Command. E-767 AWACS.' },
  { id: 'jasdf_iruma', name: 'Iruma Air Base', lat: 35.8418, lon: 139.411, type: 'japan', country: 'Japan', arm: 'ASDF', status: 'active', description: 'Air Defense Command HQ. Central readiness force.' },
  // MSDF (Maritime)
  { id: 'jmsdf_yokosuka', name: 'Yokosuka (JMSDF)', lat: 35.2863, lon: 139.653, type: 'japan', country: 'Japan', arm: 'MSDF', status: 'active', description: 'Self-Defense Fleet HQ. Escort Fleet. Aegis destroyers.' },
  { id: 'jmsdf_kure', name: 'Kure Naval Base', lat: 34.2336, lon: 132.528, type: 'japan', country: 'Japan', arm: 'MSDF', status: 'active', description: 'Submarine Fleet HQ. Soryu/Taigei-class SSK.' },
  { id: 'jmsdf_sasebo', name: 'Sasebo (JMSDF)', lat: 33.1628, lon: 129.715, type: 'japan', country: 'Japan', arm: 'MSDF', status: 'active', description: 'JMSDF District Command. Osumi-class LST.' },
  { id: 'jmsdf_maizuru', name: 'Maizuru Naval Base', lat: 35.4756, lon: 135.377, type: 'japan', country: 'Japan', arm: 'MSDF', status: 'active', description: 'Japan Sea side fleet. Anti-submarine warfare.' },
  { id: 'jmsdf_ominato', name: 'Ominato Naval Base', lat: 41.2390, lon: 140.941, type: 'japan', country: 'Japan', arm: 'MSDF', status: 'active', description: 'Northern district. Tsugaru Strait defense.' },

  // === US FORCES KOREA (USFK) ===
  { id: 'camp_humphreys', name: 'Camp Humphreys', lat: 36.9651, lon: 127.033, type: 'us-nato', country: 'South Korea', arm: 'Army', status: 'active', description: 'USFK HQ. Largest US overseas base. 8th Army.' },
  { id: 'osan_ab', name: 'Osan Air Base', lat: 37.0910, lon: 127.031, type: 'us-nato', country: 'South Korea', arm: 'Air Force', status: 'active', description: '51st Fighter Wing. F-16. A-10. Peninsula air defense.' },
  { id: 'kunsan_ab', name: 'Kunsan Air Base', lat: 35.9022, lon: 126.625, type: 'us-nato', country: 'South Korea', arm: 'Air Force', status: 'active', description: '8th Fighter Wing "Wolf Pack". F-16. Counter-air.' },
  { id: 'usag_daegu', name: 'USAG Daegu', lat: 35.8703, lon: 128.591, type: 'us-nato', country: 'South Korea', arm: 'Army', status: 'active', description: 'US Army logistics hub. Rear area support.' },
  { id: 'chinhae_fleet', name: 'Fleet Activities Chinhae', lat: 35.1028, lon: 129.040, type: 'us-nato', country: 'South Korea', arm: 'Navy', status: 'active', description: 'US Navy logistics. Mine countermeasures.' },

  // === US PACIFIC (Guam & Marianas) ===
  { id: 'andersen_afb', name: 'Andersen Air Force Base', lat: 13.5792, lon: 144.923, type: 'us-nato', country: 'Guam', arm: 'Air Force', status: 'active', description: 'B-52/B-2/B-1 rotational deployments. Pacific power projection.' },
  { id: 'naval_base_guam', name: 'Naval Base Guam', lat: 13.4493, lon: 144.656, type: 'us-nato', country: 'Guam', arm: 'Navy', status: 'active', description: 'SSN homeport. Submarine squadron. Pacific undersea warfare.' },
  { id: 'camp_blaz', name: 'Camp Blaz', lat: 13.5770, lon: 144.868, type: 'us-nato', country: 'Guam', arm: 'Marines', status: 'active', description: 'Marine Corps Base. III MEF units relocating from Okinawa.' },

  // === RUSSIA (Pacific-facing) ===
  { id: 'vladivostok_fleet', name: 'Vladivostok (Pacific Fleet)', lat: 43.1200, lon: 131.900, type: 'russia', country: 'Russia', arm: 'Navy', status: 'active', description: 'Pacific Fleet HQ. Missile cruisers, destroyers. Close to Japan Sea.' },
  { id: 'petropavlovsk', name: 'Rybachiy Nuclear Sub Base', lat: 52.9300, lon: 158.500, type: 'russia', country: 'Russia', arm: 'Navy', status: 'active', description: 'Pacific Fleet SSBN base. Borei-class missile submarines.' },
  { id: 'yelizovo_ab', name: 'Yelizovo Air Base', lat: 53.1672, lon: 158.454, type: 'russia', country: 'Russia', arm: 'Air Force', status: 'active', description: 'Tu-95 Bear bombers. MiG-31 interceptors. Kamchatka.' },
  { id: 'iturup_base', name: 'Iturup Island Base', lat: 44.9270, lon: 147.854, type: 'russia', country: 'Russia', arm: 'Combined arms', status: 'active', description: 'Southern Kuriles (disputed). Bastion-P anti-ship missiles. S-300V4.' },
  { id: 'kunashir_base', name: 'Kunashir Island Base', lat: 44.0700, lon: 145.860, type: 'russia', country: 'Russia', arm: 'Combined arms', status: 'active', description: 'Southern Kuriles (disputed). Bal-E coastal defense missiles.' },

  // === CHINA (Eastern Theater) ===
  { id: 'pla_eastern_theater', name: 'PLA Eastern Theater HQ', lat: 32.0603, lon: 118.780, type: 'china', country: 'China', arm: 'Combined arms', status: 'active', description: 'Eastern Theater Command (Nanjing). Responsible for Taiwan & East China Sea.' },
  { id: 'pla_northern_theater', name: 'PLA Northern Theater HQ', lat: 41.8057, lon: 123.431, type: 'china', country: 'China', arm: 'Combined arms', status: 'active', description: 'Northern Theater Command (Shenyang). Korean peninsula contingency.' },
  { id: 'pla_navy_east', name: 'PLA Navy East Sea Fleet', lat: 29.8683, lon: 121.544, type: 'china', country: 'China', arm: 'Navy', status: 'active', description: 'East Sea Fleet (Ningbo). Senkaku/Diaoyu operations. Taiwan strait.' },
  { id: 'pla_navy_north', name: 'PLA Navy North Sea Fleet', lat: 36.0671, lon: 120.383, type: 'china', country: 'China', arm: 'Navy', status: 'active', description: 'North Sea Fleet (Qingdao). Yellow Sea, Bohai. SSBN bastion.' },
  { id: 'scs_woody_island', name: 'Woody Island', lat: 16.8344, lon: 112.340, type: 'china', country: 'Disputed', arm: 'Combined arms', status: 'active', description: 'Paracel Islands. Airstrip, radar, HQ-9 SAM. South China Sea outpost.' },
  { id: 'scs_fiery_cross', name: 'Fiery Cross Reef', lat: 9.5458, lon: 112.888, type: 'china', country: 'Disputed', arm: 'Combined arms', status: 'active', description: 'Spratly Islands. 3km runway, radar, CIWS. Artificial island base.' },

  // === NORTH KOREA ===
  { id: 'nk_yongbyon', name: 'Yongbyon Nuclear Complex', lat: 39.7953, lon: 125.755, type: 'other', country: 'North Korea', arm: 'Nuclear', status: 'active', description: 'Primary nuclear weapons facility. Plutonium reactor, uranium enrichment.' },
  { id: 'nk_sohae', name: 'Sohae Satellite Launch', lat: 39.6600, lon: 124.705, type: 'other', country: 'North Korea', arm: 'Missile', status: 'active', description: 'Satellite/ICBM launch facility. Tongchang-ri.' },
  { id: 'nk_punggye', name: 'Punggye-ri Test Site', lat: 41.2881, lon: 129.097, type: 'other', country: 'North Korea', arm: 'Nuclear', status: 'active', description: 'Nuclear weapons test site. 6 tests conducted. May be reactivated.' },

  // === TAIWAN (regional context) ===
  { id: 'tw_zuoying', name: 'Zuoying Naval Base', lat: 22.6986, lon: 120.278, type: 'other', country: 'Taiwan', arm: 'Navy', status: 'active', description: 'ROC Navy Fleet Command. Major surface combatant base.' },
  { id: 'tw_hualien', name: 'Hualien Air Base', lat: 24.0231, lon: 121.616, type: 'other', country: 'Taiwan', arm: 'Air Force', status: 'active', description: 'ROCAF F-16V wing. Eastern coast defense. Mountain shelters.' },
];

// Summary by type:
// US Forces Japan: 18, JSDF: 16, US Forces Korea: 5, US Pacific (Guam): 3
// Russia Pacific: 5, China Eastern Theater: 6, North Korea: 3, Taiwan: 2
// Total: 58 Japan-security-focused bases

