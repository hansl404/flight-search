// Priority Pass lounge data. Edit this file as lounge names, terminals, and hours change.
const priorityPassLounges = {
    ICN: [
        {
            name: 'Matina Lounge',
            terminal: 'Terminal 1 and 2',
            hours: '06:00 - 22:00',
            notes: 'Expect long lines. Known for having good food here, but can be noisy'
        },
        {
            name: 'Sky Hub Lounge',
            terminal: 'Terminal 1 and 2',
            hours: '24 hours',
            notes: 'Much shorter lines than Matina and quieter environment, but food is not as good'
        }
    ],
    GMP: [
        {
            name: 'Sky Hub Lounge',
            terminal: 'International Terminal',
            hours: '06:30 - 20:00',
            notes: ''
        }
    ],
    PUS: [
        {
            name: 'Korean Air Lounge',
            terminal: 'International Terminal',
            hours: '07:00 - 13:00',
            notes: '',
        },
        {
            name: 'N Sky Hub Lounge',
            terminal: 'International Terminal',
            hours: '06:30 - 21:30',
            notes: '',
        },
    ],
    CJU: [
        {
            name: 'Korean Air Lounge',
            terminal: 'International terminal',
            hours: '06:00 - 21:00',
            notes: 'Landside, checkin counters are 50 meters away',
        },
    ],
    TPE: [
        {
            name: 'Plaza Premium Lounge(s)',
            terminal: 'Terminal 1 and 2',
            hours: 'Zone D is 24 hours, Zone A1 and C is 05:00 - 23:00',
            notes: 'Placeholder note - update manually'
        },
        {
            name: 'Oriental Club Lounge',
            terminal: 'Terminal 2',
            hours: '24 hours',
            notes: 'Placeholder note - update manually'
        }
    ],
    TSA: [
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal 2',
            hours: '05:30 - 20:00',
            notes: '',
        },
    ],
    HKG: [
        {
            name: 'Kyra Lounge (near gate 23)',
            terminal: 'Terminal 1',
            hours: '05:30 - 23:30',
            notes: 'Fancy, modern lounge. A bit difficult to find, need to go down 1 level near gate 23'
        },
        {
            name: 'Kyra Lounge (near gate 40)',
            terminal: 'Terminal 1',
            hours: '06:00 - 23:59',
            notes: ''
        },
        {
            name: 'Plaza Premium Lounge (near gate 70)',
            terminal: 'Terminal 1',
            hours: '24 hours',
            notes: ''
        },
        {
            name: 'Plaza Premium Lounge (near gate 1)',
            terminal: 'Terminal 1',
            hours: '24 hours',
            notes: 'Dimly lit'
        },
        {
            name: 'Plaza Premium Lounge (near gate 35)',
            terminal: 'Terminal 1',
            hours: '06:00 - 01:00',
            notes: 'At the furthest end, long walk. May restrict to 2 hours when busy'
        }
    ],
    SIN: [
        {
            name: 'Changi Lounge',
            terminal: 'Jewel',
            hours: '06:00 - 22:00',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal 1',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'SATS Premier Lounge',
            terminal: 'Terminal 1,2,3',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Marhaba Lounge',
            terminal: 'Terminal 1 and 3',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Ambassador Transit Lounge',
            terminal: 'Terminal 2 and 3',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Blossom Lounge',
            terminal: 'Terminal 4',
            hours: '24 hours',
            notes: '',
        },
    ],
    KUL: [
        {
            name: 'Sphere Lounge',
            terminal: 'Terminal 1',
            hours: '07:00 - 23:00',
            notes: 'Landside, use Skybridge',
        },
        {
            name: 'Plaza Premium Lounge',
            terminal: 'KLIA Terminal 1 Contact Pier and Terminal 2',
            hours: '24 hours',
            notes: 'Terminal 2 lounge is landside, next to Hometown Hainan Coffee',
        },
        {
            name: 'Sky Suite Airport Lounge',
            terminal: 'Terminal 1 (Satellite) and Terminal 2',
            hours: '24 hours',
            notes: 'Terminal 2 lounge is landside',
        },
        {
            name: 'Travel Club Lounge',
            terminal: 'Terminal 1 (Satellite) and Terminal 2',
            hours: '24 hours',
            notes: 'Terminal 2 has 2, one near sector 6 and one near gate L8',
        },
        {
            name: 'Capsule Transit MAX',
            terminal: 'Terminal 2',
            hours: '24 hours',
            notes: 'Landside near Verrona Bakery',
        },
    ],
    BKK: [
        {
            name: 'Mirage First Class Lounge',
            terminal: 'International Concourse A,C,D,G,Satellite',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Mirage Business Class Lounge',
            terminal: 'International Concourse D,F,G,Satellite',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'The Coral Finest Business Class Lounge',
            terminal: 'International Concourse C,D',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge',
            terminal: 'International Concourse G',
            hours: '24 hours',
            notes: '',
        },
    ],
    HND: [
        {
            name: 'Power Lounge',
            terminal: 'Terminal 1 and 2',
            hours: '09:00 - 16:00',
            notes: 'Power Lounge Premium in T2 is 06:30-01:30',
        },
        {
            name: 'Airport Lounge South',
            terminal: 'Terminal 2',
            hours: '09:00 - 16:00',
            notes: ''
        },
        {
            name: 'Sky Lounge South',
            terminal: 'Terminal 3',
            hours: '24 hours',
            notes: ''
        },
        {
            name: 'TIAT Lounge',
            terminal: 'Terminal 3',
            hours: '01:00 - 05:00',
            notes: ''
        }
    ],
    NRT: [
        {
            name: 'NOA Lounge',
            terminal: 'Terminal 1',
            hours: '07:30 - 21:00',
            notes: ''
        },
        {
            name: 'Executive Lounge',
            terminal: 'Terminal 1 and 2',
            hours: '07:30 - 21:00',
            notes: ''
        },
        {
            name: 'KoCoo',
            terminal: 'Terminal 2',
            hours: '07:30 - 21:00',
            notes: ''
        },
    ],
    KIX: [
        {
            name: 'KIX Airport Cafe Lounge NODOKA',
            terminal: 'International Terminal',
            hours: '24 hours',
            notes: 'Landside (2nd floor, take shuttle bus going to terminal 2 and go to Aeroplaza area)',
        },
    ],
    CTS: [
        {
            name: 'Cafe Sky Library',
            terminal: 'International Terminal',
            hours: '11:00 - 20:00',
            notes: 'No food',
        },
    ],
    FUK: [
        {
            name: 'Korean Air Lounge',
            terminal: 'International Terminal',
            hours: '08:00 - 15:00 and 18:30 - 21:00',
            notes: '',
        },
        {
            name: 'Lounge Fukuoka',
            terminal: 'International Terminal',
            hours: 'First flight to last flight',
            notes: '',
        },
    ],
    PVG: [
        {
            name: 'VIP Lounge 9',
            terminal: 'Terminal 1',
            hours: '06:00 - 23:00',
            notes: '',
        },
        {
            name: 'China Eastern Lounge 36',
            terminal: 'Terminal 1',
            hours: '05:30 - Last China Eastern flight',
            notes: '',
        },
        {
            name: 'China Eastern Lounge 35',
            terminal: 'Terminal 1',
            hours: '04:30 - Last China Eastern flight',
            notes: '',
        },
        {
            name: 'VIP Lounge 39',
            terminal: 'Terminal 1',
            hours: '06:00 - 23:00',
            notes: '',
        },
        {
            name: 'Juneyao Air Lounge 72',
            terminal: 'Terminal 2',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Juneyao Air Lounge 86',
            terminal: 'Terminal 2',
            hours: '05:30 - 23:00',
            notes: '',
        },
        {
            name: 'China Eastern Lounge 77',
            terminal: 'Terminal 2',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'VIP Lounge 69',
            terminal: 'Terminal 2',
            hours: '06:00 - 23:00',
            notes: '',
        },
        {
            name: 'VIP Lounge 73',
            terminal: 'Terminal 2',
            hours: '06:00 - 23:00',
            notes: '',
        },
        {
            name: 'VIP Lounge 120',
            terminal: 'Terminal 1 (Satellite)',
            hours: '06:00 - last flight',
            notes: '',
        },
        {
            name: 'VIP Lounge 135',
            terminal: 'Terminal 1 (Satellite)',
            hours: '06:00 - last flight',
            notes: '',
        },
        {
            name: 'China Eastern Lounge 101',
            terminal: 'Terminal 1 (Satellite)',
            hours: '04:30 - last China Eastern flight',
            notes: '',
        },
        {
            name: 'China Eastern Lounge 137',
            terminal: 'Terminal 1 (Satellite)',
            hours: '05:30 - last China Eastern flight',
            notes: '',
        },
        {
            name: 'China Southern First/Business Class Lounge 152',
            terminal: 'Terminal 2 (Satellite)',
            hours: 'First - last China Southern flight',
            notes: '',
        },
        {
            name: 'VIP Lounge 170',
            terminal: 'Terminal 2 (Satellite)',
            hours: '06:00 - last flight',
            notes: '',
        },
        {
            name: 'VIP Lounge 190',
            terminal: 'Terminal 2 (Satellite)',
            hours: '06:00 - last flight',
            notes: '',
        },
    ],
    PEK: [
        {
            name: 'BGS Premier Lounge',
            terminal: 'Terminal 2 and 3E',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Fortune Wings Lounge',
            terminal: 'Terminal 2',
            hours: '90 min before first flight - last flight',
            notes: '',
        },
        {
            name: 'China Eastern Airlines V2 Lounge',
            terminal: 'Terminal 2',
            hours: '05:00 - Last China Eastern flight',
            notes: '',
        },
        {
            name: 'Joy Rest Lounge',
            terminal: 'Terminal 3E',
            hours: '24 hours',
            notes: '',
        },
    ],
    CAN: [
        {
            name: 'Hainan Airlines First Class Lounge',
            terminal: 'Terminal 1',
            hours: '06:30 - 21:30',
            notes: '',
        },
        {
            name: 'Shenzhen Airlines King Lounge',
            terminal: 'Terminal 1',
            hours: '06:30 - 21:30',
            notes: '',
        },
        {
            name: 'China Southern First/Business Class Lounge',
            terminal: 'Terminal 2',
            hours: '04:30 - Last China Southern flight',
            notes: '',
        },
        {
            name: 'China Southern Gold/Silver/Elite Plus Lounge',
            terminal: 'Terminal 2',
            hours: '06:00 - Last China Southern flight',
            notes: '',
        },
        {
            name: 'Premium Lounge',
            terminal: 'Terminal 2',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Easy-boarding Lounge',
            terminal: 'Terminal 2',
            hours: '06:30 - 21:30',
            notes: '',
        },
        {
            name: 'Lounge L35',
            terminal: 'Terminal 3',
            hours: '24 hours',
            notes: '',
        },
        {
            name: 'Lounge L33',
            terminal: 'Terminal 3',
            hours: '06:30 - 21:30',
            notes: '',
        },
        {
            name: 'Lounge L34',
            terminal: 'Terminal 3',
            hours: '06:30 - 21:30',
            notes: '',
        },
    ],
    TFU: [
        {
            name: 'China Eastern Airlines Lounge',
            terminal: 'Terminal 2',
            hours: '06:00 - Last MU flight',
            notes: '',
        },
    ],
    SZX: [
        {
            name: 'China Southern First/Business Lounge V2',
            terminal: 'Terminal 3',
            hours: 'First - last China Southern flight',
            notes: '',
        },
        {
            name: 'Domestic Guest Lounge',
            terminal: 'Terminal 3',
            hours: '06:00 - 22:00',
            notes: '',
        },
        {
            name: 'China Southern Gold Silver/Elite Plus Lounge V3',
            terminal: 'Terminal 3',
            hours: '120 minutes before first China Southern flight - last China Southern flight',
            notes: '',
        },
        {
            name: 'China Southern Lounge',
            terminal: 'Terminal 3S',
            hours: '2 hours before first China Southern flight - last China Southern flight',
            notes: '',
        },
    ],
    TAO: [
        {
            name: 'Caissa VIP Lounge V1',
            terminal: 'International Terminal',
            hours: '05:30 - last flight',
            notes: '',
        },
        {
            name: 'VIP Member Lounge of Shandong Airlines',
            terminal: 'International Terminal',
            hours: '05:00 - 21:00',
            notes: '',
        },
        {
            name: 'VIP Club 5',
            terminal: 'International Terminal',
            hours: '10:30 - 14:30',
            notes: '',
        },
        {
            name: 'VIP Club 2',
            terminal: 'International Terminal',
            hours: '06:30 - last flight',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge V1',
            terminal: 'International Terminal',
            hours: '05:30 - last flight',
            notes: '',
        },
    ],
    CKG: [
        {
            name: 'China Southern Gold/Silver Elite Plus Lounge',
            terminal: 'Terminal 3A',
            hours: '04:40 - Last China Southern flight',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge (Departures)',
            terminal: 'Terminal 3A Landside',
            hours: '06:00 - 23:00',
            notes: 'Time limit of 2 hours, 1 complimentary set meal at the ramen restaurant',
        },
        {
            name: 'Plaza Premium Lounge (near gate E09)',
            terminal: 'Terminal 3A',
            hours: '07:00 - 23:00',
            notes: 'Time limit of 2 hours, complimentary set meal at the ramen restaurant',
        },
        {
            name: 'Plaza Premium Lounge (near gate H02)',
            terminal: 'Terminal 3A',
            hours: '06:00 - 02:00',
            notes: 'Time limit of 2 hours, complimentary set meal at the ramen restaurant',
        },
    ],
    MEL: [
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal 2',
            hours: '08:30 - 00:00',
            notes: '',
        },
        {
            name: 'The House',
            terminal: 'Terminal 2',
            hours: '07:00 - 00:00',
            notes: '',
        },
        {
            name: 'Marhaba Lounge',
            terminal: 'Terminal 2',
            hours: '05:30 - 23:00',
            notes: 'The congee is very good',
        },
        {
            name: 'REX Lounge',
            terminal: 'Terminal 4',
            hours: '06:00 - 19:00, 10:00 - 19:00 on Sunday',
            notes: '',
        },
    ],
    SYD: [
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal 1',
            hours: '06:00 - 22:00',
            notes: '',
        },
        {
            name: 'The Housee',
            terminal: 'Terminal 1',
            hours: '05:00 - 22:00',
            notes: '',
        },
        {
            name: 'REX Lounge',
            terminal: 'Terminal 2',
            hours: '05:30 - 19:00, 07:30 - 19:00 on Sunday',
            notes: '',
        },

    ],
    YVR: [
        {
            name: 'Plaza Premium Lounge',
            terminal: 'International Terminal',
            hours: '06:30 - 01:00',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge (US Departures)',
            terminal: 'International Terminal',
            hours: '04:45 - 21:00, 04:45 - 22:00 on weekends',
            notes: '',
        },
        {
            name: 'Skyteam Lounge',
            terminal: 'International Terminal',
            hours: '24 hours',
            notes: '',
        },
    ],
    YYZ: [
        {
            name: 'Plaza Premium Lounge (US Departures)',
            terminal: 'Terminal 1 and 3',
            hours: '05:30 - 21:00',
            notes: '',
        },
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal 3',
            hours: '05:30 - 01:00',
            notes: '',
        },
        {
            name: 'KLM Crown Lounge',
            terminal: 'Terminal 3',
            hours: '08:00 - 20:30 on Tu/Th/Sat/Sun, 08:00 - 22:30 on Mon/Wed/Fri',
            notes: '',
        },
    ],
    JFK: [
        {
            name: 'Air France Lounge',
            terminal: 'Terminal 1',
            hours: '07:00 - 00:00',
            notes: 'Nice lounge, but may restrict PP card member entry'
        },
        {
            name: 'Turkish Airlines Lounge',
            terminal: 'Terminal 1',
            hours: '09:00 - 00:00',
            notes: 'Nice lounge, but can get busy'
        },
        {
            name: 'Korean Air Lounge',
            terminal: 'Terminal 1',
            hours: '21:30 - 00:50',
            notes: 'Not hard to get in, but no real food and very basic lounge. A bit hard to find'
        },
        {
            name: 'VIP One Lounge',
            terminal: 'Landside',
            hours: '08:00 - 00:00',
            notes: 'Very basic lounge, but gives access to special security line 3 hours before flight'
        },
        {
            name: 'Virgin Atlantic Clubhouse',
            terminal: 'Terminal 4',
            hours: '05:00 - 13:30',
            notes: ''
        },
    ],
    SEA: [
        {
            name: 'The Club SEA',
            terminal: 'Concourse A and South Satellite',
            hours: '06:00 - 01:30',
            notes: '',
        },
    ],
    SFO: [
        {
            name: 'China Airlines Lounge',
            terminal: 'International Terminal A',
            hours: '08:00 - 20:30',
            notes: '',
        },
        {
            name: 'Golden Gate Lounge',
            terminal: 'International Terminal A',
            hours: '07:00 - 20:00',
            notes: '',
        },
        {
            name: 'Virgin Atlantic Clubhouse',
            terminal: 'International Terminal A',
            hours: '09:00 - 13:30 and 18:00 - 22:30',
            notes: '',
        },
        {
            name: 'The Club SFO',
            terminal: 'Terminal 1',
            hours: '04:30 - 23:30',
            notes: '',
        },
    ],
    ORD: [
        {
            name: 'Air France Lounge',
            terminal: 'Terminal 5',
            hours: '05:00 - 20:00',
            notes: 'PP app says card holders cannot enter from 12:00 - 17:00',
        },
        {
            name: 'Wingtips Lounge',
            terminal: 'Terminal 5',
            hours: '09:00 - 22:00',
            notes: '',
        },
        {
            name: 'Swissport Lounge',
            terminal: 'Terminal 5',
            hours: '07:00 - 00:00',
            notes: 'PP app warns that time limits may apply especially between 15:30 - 20:30',
        },
    ],
    DFW: [
        {
            name: 'The Club DFW',
            terminal: 'Terminal D',
            hours: '04:00 - 22:30',
            notes: 'Can reserve in advance via PP app',
        },
        {
            name: 'Plaza Premium Lounge',
            terminal: 'Terminal E',
            hours: '06:00 - 20:00',
            notes: '',
        },
    ],
    ATL: [
        {
            name: 'The Club ATL',
            terminal: 'Concourse F',
            hours: '06:00 - 22:00 and 11:00 - 22:00',
            notes: '',
        },
    ],
    IAD: [
        {
            name: 'Virgin Atlantic Clubhouse',
            terminal: 'Concourse A',
            hours: '09:00 - 19:00',
            notes: '',
        },
        {
            name: 'Air France Lounge',
            terminal: 'Concourse A',
            hours: '07:30 - 22:00',
            notes: 'PP app suggests no entry between 15:00 - 20:00',
        },
        {
            name: 'Turkish Airlines Lounge',
            terminal: 'Concourse B',
            hours: '07:15 - 22:00',
            notes: '',
        },
    ],
    MSP: [
        {
            name: 'PGA MSP Lounge',
            terminal: 'Terminal 1',
            hours: '08:00 - 20:00 (19:00 on weekends)',
            notes: '',
        },
        {
            name: 'Portal Lounge',
            terminal: 'Terminal 1',
            hours: '04:00 - 21:00',
            notes: '',
        },
        {
            name: 'Escape Lounges',
            terminal: 'Terminal 1',
            hours: '04:00 - 21:00',
            notes: '',
        },
    ],
    DTW: [
        {
            name: 'Lufthansa Business Lounge',
            terminal: 'Warren C. Evans Terminal',
            hours: '06:00 - 12:00 and 17:00 - 20:00',
            notes: '',
        },
    ],
    LAS: [
        {
            name: 'The Club LAS',
            terminal: 'Terminal 1',
            hours: '05:00 - 23:30',
            notes: 'PP site warns that access may be especially restricted around 11:00 - 16:00',
        },
        {
            name: 'The Club LAS',
            terminal: 'Terminal 3',
            hours: '05:00 - 00:00',
            notes: 'PP site warns that access may be especially restricted around 16:00 - 22:00',
        },
    ]
}

function getPriorityPassLounges(airportCode) {
    return priorityPassLounges[airportCode?.toUpperCase()] || []
}

window.getPriorityPassLounges = getPriorityPassLounges
