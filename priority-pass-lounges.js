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
            notes: 'Nice lounge, can get busy'
        },
        {
            name: 'Korean Air Lounge',
            terminal: 'Terminal 1',
            hours: '21:30 - 00:50',
            notes: 'Not hard to get in, but no real food and very basic lounge'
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
    ]
}

function getPriorityPassLounges(airportCode) {
    return priorityPassLounges[airportCode?.toUpperCase()] || []
}

window.getPriorityPassLounges = getPriorityPassLounges
