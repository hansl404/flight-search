// reference: https://serpapi.com/google-flights-api

// Data stuff and customization
const data = {
    cpp: {"KE":1.5,"UA":1.2,"AS":1.3,"AA":1.4,"B6":1.3,"CX":1.3},
    korean_miles: {"JFK":6865,"DFW":6824,"SEA":5196,"LAX":5973,"ORD":6538,"BOS":6808,"ATL":7132,"HKG":1295,"TPE":914,"KUL":2867,"BKK":2286,"SGN":2223,"PVG":525,"SIN":2883,"NRT":758,"HND":758,"ITM":525,"KIX":525,"SZX":1281,"CAN":1269,"TAO":370},
    cathay_miles: {"CAN":300,"TPE":300,"CKG":300,"SZX":300,"ICN":800,"HND":800,"NRT":800,"SIN":800,"KUL":800,"PVG":800,"SHA":800,"PKX":800,"PEK":800,"KIX":800,"LAX":2500,"SFO":2500,"SEA":2500,"ORD":3000,"IAD":3000,"JFK":3000,"DFW":3000,"BOS":3000},
    cashback: 3,  // percent cash back from credit card
    include_airlines: "KE,OZ,YP,DL,UA,AA,AS,WN,AC,BR,CI,JX,CX,JL,NH,VN,SQ,TR,MM,TW,7C,LJ,B6,F9,ZG,MH,TG"
}

// let result = mock  // store result of API call here once to minimize calls
let result = {}
const distCache = {}
const mctCache = {}

const inputs = document.getElementById('inputs')
const get_curr_loc_btn = document.getElementById('get-curr-loc-btn')
const start_input = document.getElementById('start')
const end_input = document.getElementById('end')
const date_input = document.getElementById('date')
flatpickr(date_input, {
    dateFormat: 'Y-m-d',
    minDate: 'today',
    disableMobile: true,
})
const search_btn = document.getElementById('search-btn')
const results = document.getElementById('results')
const airlines = document.getElementById('airlines')
const airline_buttons = document.querySelectorAll('#airlines button')
const bigbutton = document.getElementById('bigbutton')
const bigbuttonmsg = document.getElementById('bigbuttonmsg')
const settings_btn = document.getElementById('settings-btn')

// initialize CPP and cashback inputs from data, and sync changes back
const cppKeys = Object.keys(data.cpp)
cppKeys.forEach(key => {
    const input = document.getElementById(`cpp-${key}`)
    if (input) {
        input.value = data.cpp[key]
        input.addEventListener('sl-input', () => {
            const val = parseFloat(input.value)
            if (!isNaN(val) && val >= 0) data.cpp[key] = val
        })
    }
})
const cashbackInput = document.getElementById('cashback-input')
cashbackInput.value = data.cashback
cashbackInput.addEventListener('sl-input', () => {
    const val = parseFloat(cashbackInput.value)
    if (!isNaN(val) && val >= 0) data.cashback = val
})

const highlighted = {}
airline_buttons.forEach(button => {
    highlighted[button.id] = true
    button.addEventListener('click', () => {
        if (button.id == 'SKYTEAM' || button.id == 'STAR_ALLIANCE' || button.id == 'ONEWORLD' || button.id == 'NONALLIANCE') {
            refreshAllianceFilter(button.id)
        } else {
            highlighted[button.id] = !highlighted[button.id]
            refreshFilter(button.id)
        }
    })
})

const foundCurrentLocation = position => {
    console.log(position.coords.latitude)
    console.log(position.coords.longitude)
}

const notFoundCurrentLocation = () => {
    console.log('Failed to find current location')
}

get_curr_loc_btn.onclick = () => {
    navigator.geolocation.getCurrentPosition(foundCurrentLocation, notFoundCurrentLocation)
}

const getDist = async(to,from) => {
    const url = `https://airportgap.com/api/airports/distance?from=${from}&to=${to}`
    try {
        const response = await fetch(url, {method: 'POST'})
        const data = await response.json()
        return Math.floor(data.data.attributes.miles)
    } catch (error) {
        console.log(error)
    }
}

const getMct = async(airport) => {
    if (!airport) return null
    const code = airport.toUpperCase()
    if (mctCache[code] !== undefined) return mctCache[code]

    try {
        const response = await fetch(`/api/mct/${code}`)
        if (!response.ok) throw new Error(`MCT HTTP Error: ${response.status}`)
        mctCache[code] = await response.json()
    } catch (error) {
        console.log(error)
        mctCache[code] = null
    }

    return mctCache[code]
}

const getConnectionMinimum = (mctData, inboundAirline, outboundAirline) => {
    if (!mctData) return null
    if (inboundAirline !== outboundAirline && mctData.mct_interline) return mctData.mct_interline
    return mctData.mct_international_to_international || mctData.mct_interline || null
}

const getLayoverStatus = (duration, minimum) => {
    if (!minimum) return {label: 'MCT unavailable', className: 'mct-unknown'}
    if (duration < minimum) return {label: 'Risky connection', className: 'mct-risky'}
    if (duration < minimum + 30) return {label: 'Tight connection', className: 'mct-tight'}
    return {label: 'Comfortable connection', className: 'mct-comfortable'}
}

const updateLayoverMct = async(layoverInfo, airport, duration, inboundAirline, outboundAirline) => {
    const mctData = await getMct(airport)
    const minimum = getConnectionMinimum(mctData, inboundAirline, outboundAirline)
    const status = getLayoverStatus(duration, minimum)

    layoverInfo.classList.remove('mct-loading', 'mct-unknown', 'mct-risky', 'mct-tight', 'mct-comfortable')
    layoverInfo.classList.add(status.className)
    layoverInfo.textContent = minimum
        ? `Minimum recommended: ${minimum} min - ${status.label}`
        : status.label
}

const getFlightLoungeAirports = (flight) => {
    const airports = [flight.flights[0].departure_airport.id]
    if (flight.layovers) {
        flight.layovers.forEach((layover, index) => {
            airports.push(layover.id || flight.flights[index].arrival_airport.id)
        })
    }
    return [...new Set(airports.filter(Boolean))]
}

const openLoungesPopup = (airportCodes) => {
    const overlay = document.createElement('div')
    overlay.classList.add('popup-overlay', 'lounge-overlay')

    const popupBox = document.createElement('div')
    popupBox.classList.add('popup-box', 'lounge-popup-box')

    const closeBtn = document.createElement('button')
    closeBtn.classList.add('popup-close')
    closeBtn.type = 'button'
    closeBtn.setAttribute('aria-label', 'Close Priority Pass lounges')
    closeBtn.textContent = 'X'

    const title = document.createElement('div')
    title.classList.add('title')
    title.textContent = 'Priority Pass Lounges'

    const loungeList = document.createElement('div')
    loungeList.classList.add('lounge-list')

    airportCodes.forEach(code => {
        const lounges = getPriorityPassLounges(code)
        const airportSection = document.createElement('div')
        airportSection.classList.add('lounge-airport-section')

        const airportTitle = document.createElement('div')
        airportTitle.classList.add('lounge-airport-title')
        airportTitle.textContent = code
        airportSection.appendChild(airportTitle)

        if (lounges.length === 0) {
            const emptyState = document.createElement('div')
            emptyState.classList.add('lounge-empty')
            emptyState.textContent = 'No Priority Pass lounges listed yet.'
            airportSection.appendChild(emptyState)
        } else {
            lounges.forEach(lounge => {
                const loungeCard = document.createElement('div')
                loungeCard.classList.add('lounge-card')

                const loungeName = document.createElement('div')
                loungeName.classList.add('lounge-name')
                loungeName.textContent = lounge.name

                const loungeTerminal = document.createElement('div')
                loungeTerminal.classList.add('lounge-detail')
                loungeTerminal.textContent = lounge.terminal

                const loungeHours = document.createElement('div')
                loungeHours.classList.add('lounge-detail')
                loungeHours.textContent = lounge.hours

                loungeCard.appendChild(loungeName)
                loungeCard.appendChild(loungeTerminal)
                loungeCard.appendChild(loungeHours)
                if (lounge.notes) {
                    const loungeNotes = document.createElement('div')
                    loungeNotes.classList.add('lounge-notes')
                    loungeNotes.textContent = lounge.notes
                    loungeCard.appendChild(loungeNotes)
                }
                airportSection.appendChild(loungeCard)
            })
        }

        loungeList.appendChild(airportSection)
    })

    popupBox.appendChild(closeBtn)
    popupBox.appendChild(title)
    popupBox.appendChild(loungeList)
    popupBox.addEventListener('click', (event) => event.stopPropagation())
    overlay.appendChild(popupBox)
    document.body.appendChild(overlay)

    overlay.addEventListener('click', () => overlay.remove())
    closeBtn.addEventListener('click', () => overlay.remove())
}

const refreshFilter = (airline) => {
    let toggled_airline = document.getElementById(airline)
    if (highlighted[airline]) {
        toggled_airline.classList.remove('airline-filter-out')
    } else {
        toggled_airline.classList.add('airline-filter-out')
    }
    let exclude = Object.keys(highlighted).filter(key => !highlighted[key])

    const filteredData = {
        ...result,
        other_flights: result.other_flights.filter(flightGroup => 
            !flightGroup.flights.some(flight => 
                exclude.some(prefix => flight.flight_number.startsWith(prefix))
            )
        )
    }
    generateList(filteredData)
}

const refreshAllianceFilter = (alliance) => {
    let alliance_airlines = document.getElementById(`${alliance}-row`).children
    if (highlighted[alliance]) { // currently on, toggle off
        for (let airline of alliance_airlines) {  
            highlighted[airline.id] = false
            airline.classList.add('airline-filter-out')
        }
    } else {  // currently off, toggle on
        for (let airline of alliance_airlines) {
            highlighted[airline.id] = true
            airline.classList.remove('airline-filter-out')
        }
    }
    let exclude = Object.keys(highlighted).filter(key => !highlighted[key])
    const filteredData = {
        ...result,
        other_flights: result.other_flights.filter(flightGroup => 
            !flightGroup.flights.some(flight => 
                exclude.some(prefix => flight.flight_number.startsWith(prefix))
            )
        )
    }
    generateList(filteredData)
}

// pre-fetch distances for all legs in parallel, then compute true cost and cost_per_hr for every flight
async function precomputeAllFlights(flights) {
    // collect unique airport pairs across all legs
    const pairs = new Set()
    for (const flight of flights) {
        for (const leg of flight.flights) {
            const key = [leg.departure_airport.id, leg.arrival_airport.id].sort().join('-')
            pairs.add(key)
        }
    }

    // fetch all distances in parallel, caching results
    await Promise.all([...pairs].map(async (key) => {
        if (distCache[key] === undefined) {
            const [a, b] = key.split('-')
            distCache[key] = await getDist(a, b) || 0
        }
    }))

    // compute true cost for each flight
    for (const flight of flights) {
        let dist_flown = 0
        for (const leg of flight.flights) {
            const key = [leg.departure_airport.id, leg.arrival_airport.id].sort().join('-')
            dist_flown += distCache[key] || 0
        }
        const { points, points_val } = pointData(
            data,
            flight.flights[0].airline,
            flight.flights[0].departure_airport.id,
            flight.flights[flight.flights.length - 1].arrival_airport.id,
            flight.price,
            dist_flown
        )
        const true_cost = parseFloat((flight.price * (1 - data.cashback / 100)) - points_val / 100)
        flight._computed = { dist_flown, points, points_val, true_cost }
    }

    // find the flight with the lowest true cost to use as the baseline
    const cheapest = flights.reduce((min, f) =>
        f._computed.true_cost < min._computed.true_cost ? f : min
    )
    const cheapest_true_cost = cheapest._computed.true_cost
    const cheapest_duration = cheapest.total_duration

    // compute extra cost per hour saved vs the cheapest true-cost flight
    for (const flight of flights) {
        const cost_diff = flight._computed.true_cost - cheapest_true_cost
        const time_diff_hrs = (cheapest_duration - flight.total_duration) / 60
        let cost_per_hr = 0
        if (cost_diff > 0 && time_diff_hrs > 0) {
            cost_per_hr = parseFloat((cost_diff / time_diff_hrs).toFixed(2))
        }
        flight._computed.cost_per_hr = cost_per_hr
    }
}

// create the popup
async function openPopup(flight) {

    // Create overlay (fullscreen background)
    const overlay = document.createElement("div");
    overlay.classList.add("popup-overlay");

    // Create popup box
    const popupBox = document.createElement("div");
    const closeBtn = document.createElement("button");
    closeBtn.classList.add("popup-close");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close flight details");
    closeBtn.textContent = "X";

    // top part
    const title = document.createElement('div')
    title.classList.add('title')
    const itinerary = document.createElement('div')
    itinerary.classList.add('itinerary')
    const stats = document.createElement('div')

    // populate data
    const logo = document.createElement('img')
    logo.src = flight.airline_logo
    logo.classList.add('flight-logo')
    let airline_txt = flight.flights[0].departure_airport.time.split(" ")[0]  // "3/15/2024 - American Airlines, American Airlines
    let layovers = null
    if (flight.layovers) {
        layovers = flight.layovers
    }

    let stats_title = document.createElement('div')
    let stats_points = document.createElement('div')
    let stats_points_value = document.createElement('div')
    let stats_true_cost = document.createElement('div')
    let stats_cost_per_hr = document.createElement('div')
    let stats_dist_flown = document.createElement('div')

    for (const [i,leg] of flight.flights.entries()) {
        airline_txt += ' ' + leg.airline + ' '
        flight_stats = {}
        let itineraryItem = document.createElement('div')
        itineraryItem.classList.add('itinerary-item')
        flight_stats.airline = leg.airline
        flight_stats.start_airport = leg.departure_airport.id
        flight_stats.end_airport = leg.arrival_airport.id
        flight_stats.depart_time = leg.departure_airport.time.split(" ")[1]
        flight_stats.arrive_time = leg.arrival_airport.time.split(" ")[1]
        flight_stats.duration = Math.floor(leg.duration/60) + ' hours ' + leg.duration % 60 + ' min'
        flight_stats.logo = leg.airline_logo
        let layoverString = ''
        if (layovers && i < layovers.length) {
            let layoverAirport = layovers[i].name
            let layoverTime = Math.floor(layovers[i].duration/60) + ' hours ' + layovers[i].duration%60 + ' min'
            layoverString = `----- ${layoverTime} layover in ${layoverAirport} ${layovers[i].overnight ? '(⚠️ Overnight)' : ''} -----`
        }
        let itineraryItemLogo = document.createElement('img')
        itineraryItemLogo.src = flight_stats.logo
        itineraryItemLogo.classList.add('flight-logo')
        let itineraryItemText = document.createElement('div')
        itineraryItemText.classList.add('itinerary-copy')
        let itineraryRoute = document.createElement('div')
        itineraryRoute.textContent = `${flight_stats.depart_time} (${flight_stats.start_airport}) - ${flight_stats.arrive_time} (${flight_stats.end_airport}) (${flight_stats.duration})`
        let itineraryPlane = document.createElement('div')
        itineraryPlane.classList.add('aircraft-model')
        itineraryPlane.textContent = leg.airplane || leg.aircraft || leg.aircraft_type || 'Aircraft model not listed'
        itineraryItemText.appendChild(itineraryRoute)
        itineraryItemText.appendChild(itineraryPlane)
        itineraryItem.appendChild(itineraryItemLogo)
        itineraryItem.appendChild(itineraryItemText)
        itinerary.appendChild(itineraryItem)

        if (layoverString) {
            let layoverItem = document.createElement('div')
            layoverItem.classList.add('layover-item')
            layoverItem.textContent = layoverString
            itinerary.appendChild(layoverItem)

            let layoverInfo = document.createElement('div')
            layoverInfo.classList.add('layover-mct', 'mct-loading')
            layoverInfo.textContent = 'Checking minimum connection time...'
            itinerary.appendChild(layoverInfo)
            updateLayoverMct(
                layoverInfo,
                layovers[i].id || leg.arrival_airport.id,
                layovers[i].duration,
                leg.airline,
                flight.flights[i + 1]?.airline
            )
        }
    }

    // recalculate using current cpp values in case user changed them since search
    const { dist_flown, cost_per_hr } = flight._computed
    const freshPoint = pointData(
        data,
        flight.flights[0].airline,
        flight.flights[0].departure_airport.id,
        flight.flights[flight.flights.length - 1].arrival_airport.id,
        flight.price,
        dist_flown
    )
    const points = freshPoint.points
    const points_val = freshPoint.points_val
    const true_cost = parseFloat((flight.price * (1 - data.cashback / 100)) - points_val / 100)
    flight._computed.points = points
    flight._computed.points_val = points_val
    flight._computed.true_cost = true_cost

    title.appendChild(logo)
    let titleText = document.createElement('div')
    titleText.innerHTML = airline_txt
    titleText.innerHTML += ' $' + flight.price
    title.appendChild(titleText)

    stats_title.innerHTML = 'Stats'
    stats_title.classList.add('stats-title')

    stats_dist_flown.classList.add('stat-item')
    stats_dist_flown.innerHTML = `<span class="stat-label">Miles Flown</span><span class="stat-value">${dist_flown}</span>`

    // Determine allowed mileage programs based on operating airline
    const operatingAirline = flight.flights[0].airline
    const programLabels = { KE: 'SkyPass (KE)', UA: 'MileagePlus (UA)', AS: 'Mileage Plan (AS)', AA: 'AAdvantage (AA)', CX: 'Asia Miles (CX)' }
    const getAllowedPrograms = (airline) => {
        if (/EVA|United|Air Canada|ANA|All Nippon|Singapore/.test(airline)) return ['UA']
        if (/Korean Air|Asiana|Delta|China Airlines|Vietnam/.test(airline)) return ['KE']
        if (/American|Japan Airlines|JAL|Alaska|Cathay/.test(airline)) return ['AA', 'AS', 'CX']
        return []
    }
    const allowedPrograms = getAllowedPrograms(operatingAirline)

    stats_points.classList.add('stat-item')
    if (allowedPrograms.length > 0) {
        const programHTML = allowedPrograms.length > 1
            ? `<select class="stat-points-program">${allowedPrograms.map(p => `<option value="${p}">${programLabels[p]}</option>`).join('')}</select>`
            : `<span class="stat-points-program-fixed">${programLabels[allowedPrograms[0]]}</span>`
        stats_points.innerHTML = `
            <span class="stat-label">Points Earned</span>
            <div class="stat-points-row">
                <input type="number" class="stat-points-input" value="${parseInt(points)}" min="0">
                <button class="stat-points-reset">✕</button>
            </div>
            ${programHTML}`
    } else {
        stats_points.innerHTML = `<span class="stat-label">Points Earned</span><span class="stat-value">0</span>`
    }

    stats_points_value.classList.add('stat-item')
    stats_points_value.innerHTML = `<span class="stat-label">Points Value</span><span class="stat-value">$${parseInt(points_val/100)}</span>`

    stats_true_cost.classList.add('stat-item')
    stats_true_cost.innerHTML = `<span class="stat-label">True Cost</span><span class="stat-value">$${parseFloat(true_cost).toFixed(2)}</span>`

    stats_cost_per_hr.classList.add('stat-item')
    const cphrColor = cost_per_hr < 0 ? '#f85149' : '#e6edf3'
    stats_cost_per_hr.innerHTML = `<span class="stat-label">Extra Cost/Hour</span><span class="stat-value" style="color:${cphrColor}">$${cost_per_hr}</span>`

    stats.appendChild(stats_title)
    stats.appendChild(stats_dist_flown)
    stats.appendChild(stats_points)
    stats.appendChild(stats_points_value)
    stats.appendChild(stats_true_cost)
    stats.appendChild(stats_cost_per_hr)
    stats.classList.add('stats')

    // Wire up live recalculation for custom points input
    if (allowedPrograms.length > 0) {
        const pointsInput = stats_points.querySelector('.stat-points-input')
        const programSelect = stats_points.querySelector('.stat-points-program')
        const resetBtn = stats_points.querySelector('.stat-points-reset')

        const recalculate = () => {
            const customPoints = parseFloat(pointsInput.value) || 0
            const selectedProgram = programSelect ? programSelect.value : allowedPrograms[0]
            const newPointsVal = customPoints * data.cpp[selectedProgram]
            const newTrueCost = parseFloat((flight.price * (1 - data.cashback / 100)) - newPointsVal / 100)
            stats_points_value.querySelector('.stat-value').textContent = `$${parseInt(newPointsVal / 100)}`
            stats_true_cost.querySelector('.stat-value').textContent = `$${newTrueCost.toFixed(2)}`
            flight._computed.true_cost = newTrueCost
            flight._computed.points_val = newPointsVal
        }

        pointsInput.addEventListener('input', recalculate)
        if (programSelect) programSelect.addEventListener('change', recalculate)
        resetBtn.addEventListener('click', () => { pointsInput.value = 0; recalculate() })
    }


    popupBox.classList.add("popup-box");
    popupBox.appendChild(closeBtn);
    popupBox.appendChild(title);
    const box_content = document.createElement('div')
    box_content.classList.add('box-content')
    box_content.appendChild(itinerary)
    box_content.appendChild(stats)
    popupBox.appendChild(box_content)

    const loungeAirports = getFlightLoungeAirports(flight)
    const loungesBtn = document.createElement('button')
    loungesBtn.classList.add('lounges-btn')
    loungesBtn.type = 'button'
    loungesBtn.textContent = 'View Priority Pass Lounges'
    loungesBtn.addEventListener('click', () => openLoungesPopup(loungeAirports))
    popupBox.appendChild(loungesBtn)


    // Prevent closing when clicking inside the box
    popupBox.addEventListener("click", (event) => event.stopPropagation());

    // Append popup box to overlay
    overlay.appendChild(popupBox);
    document.body.appendChild(overlay);
    requestAnimationFrame(fitLayoverText);

    // Close popup when clicking outside the box
    overlay.addEventListener("click", () => overlay.remove());
    closeBtn.addEventListener("click", () => overlay.remove());
}

const showLoading = (message) => {
    results.innerHTML = `
        <div class="loading-state" role="status" aria-live="polite">
            <div class="loading-spinner" aria-hidden="true"></div>
            <div>${message}</div>
        </div>
    `
}

const fitTextToOneLine = (element, maxFontSize = 14, minFontSize = 9) => {
    element.style.fontSize = `${maxFontSize}px`

    while (element.scrollWidth > element.clientWidth && maxFontSize > minFontSize) {
        maxFontSize -= 0.5
        element.style.fontSize = `${maxFontSize}px`
    }
}

const fitLayoverText = () => {
    document.querySelectorAll('.layover-item').forEach(item => fitTextToOneLine(item))
}

const search = async() => {
    let start = start_input.value.toUpperCase()
    let end = end_input.value.toUpperCase()
    let date = date_input.value
    const gl = 'us'
    const hl = 'en'  // ko for korean
    const currency= 'USD'
    const type = 2  // 1 for round-trip, 2 for one-way, 3 for multi-city
    const sort_by = 2  // 1 for best, 2 for price, 3 for departure time, 4 for arrival time, 5 for duration
    
    // supported airlines for this app
    const include_airlines_url = encodeURIComponent(data.include_airlines)
    // console.log(include_airlines_url)
    
    if (!start || !end || !date) {
        console.error('start location, end location, or date is invalid')
        bigbuttonmsg.innerHTML = 'Please enter valid start location, end location, and date'
    } else {
        // general area codes (get all airports in this area)
        if (start === 'NYC') {
            start = '/m/02_286'
        } else if (start == 'SEL' || start == 'SEOUL') {
            start = '/m/0hsqf'
        } else if (start == 'TYO' || start == 'TOKYO') {
            start = '/m/07dfk'
        } else if (start == 'WAS' || start == 'DC') {
            start = '/m/0rh6k'
        } else if (start == 'BJS' || start == 'BEIJING') {
            start = '/m/01914'
        } else if (start == 'CHI' || start == 'CHICAGO') {
            start = '/m/01_d4'
        } else if (start == 'SHANGHAI') {
            start = '/m/06wjf'
        } else if (start == 'TAIPEI') {
            start = '/m/0ftkx'
        }

        if (end === 'NYC') {
            end = '/m/02_286'
        } else if (end == 'SEL' || end == 'SEOUL') {
            end = '/m/0hsqf'
        } else if (end == 'TYO' || end == 'TOKYO') {
            end = '/m/07dfk'
        } else if (end == 'WAS' || end == 'DC') {
            end = '/m/0rh6k'
        } else if (end == 'BJS' || end == 'BEIJING') {
            end = '/m/01914'
        } else if (end == 'CHI' || end == 'CHICAGO') {
            end = '/m/01_d4'
        } else if (end == 'SHANGHAI') {
            end = '/m/06wjf'
        } else if (end == 'TAIPEI') {
            end = '/m/0ftkx'
        }
        console.log(start)
        console.log(end)

        // for the distance calculation in stats, do at the end
        // getDist(start,end).then(dist => console.log(dist))

        bigbutton.style.display = 'none'
        inputs.classList.add('has-settings')
        inputs.appendChild(settings_btn)
        airlines.style.display = 'block'
        showLoading('Searching flights...')
        const url = `/api/fetch-flights?start=${start}&end=${end}&date=${date}&gl=${gl}&hl=${hl}&currency=${currency}&type=${type}&sort_by=${sort_by}&include_airlines=${include_airlines_url}`

        try {
            const response = await fetch(url)
            if (!response.ok) {
                throw new Error(`HTTP Error: Status: ${response.status}`)
            }
            const data = await response.json()
            console.log(data)
            result = data
            console.log(result)

            showLoading('Computing savings...')
            await precomputeAllFlights(result.other_flights)
            generateList(result)
        } catch (error) {
            console.error('Search failed')
            results.innerHTML = '<div class="error-state">Search failed. Please try again.</div>'
        }
    }
}

bigbutton.addEventListener('click', search)
search_btn.addEventListener('click', search)
window.addEventListener('resize', fitLayoverText)

const settingsDialog = document.getElementById('settings-dialog')
settings_btn.addEventListener('click', () => settingsDialog.show())
document.getElementById('settings-close').addEventListener('click', () => settingsDialog.hide())

let getAreaCode = (input) => {
    if (input == '/m/02_286') {
        return 'NYC (LGA,JFK,EWR)'
    } else if (input == '/m/0hsqf') {
        return 'Seoul (ICN,GMP)'
    } else if (input == '/m/07dfk') {
        return 'Tokyo (HND,NRT)'
    } else if (input == '/m/0rh6k') {
        return 'Washington DC (DCA,IAD,BWI)'
    } else if (input == '/m/01914') {
        return 'Beijing (PEK,PKX)'
    } else if (input == '/m/01_d4') {
        return 'Chicago (ORD,MDW)'
    } else if (input == '/m/06wjf') {
        return 'Shanghai (PVG,SHA)'
    } else if (input == '/m/0ftkx') {
        return 'Taipei (TPE,TSA)'
    } else {
        return input
    }
}

generateList = (flightdata) => {
    results.innerHTML = ''
    console.log(flightdata.other_flights[0])

    let search_info = document.createElement('div')
    let area_dept = flightdata.search_parameters.departure_id
    let area_arr = flightdata.search_parameters.arrival_id
    let sit = `Results for flights from ${getAreaCode(flightdata.search_parameters.departure_id)} to ${getAreaCode(flightdata.search_parameters.arrival_id)} on ${flightdata.search_parameters.outbound_date}`
    search_info.innerHTML = sit
    results.appendChild(search_info)

    flightdata.other_flights.forEach(flight => {

        let flight_container = document.createElement('div')
        flight_container.classList.add('flight-container')

        flight_container.addEventListener('click', () => openPopup(flight))

        let logo = document.createElement('img')
        logo.src = flight.airline_logo
        logo.classList.add('flight-logo')

        let airlines = document.createElement('div')
        let airline_txt = ''
        let unique_airlines = new Set()
        flight.flights.forEach(flight => {
            unique_airlines.add(flight.airline)
        })
        for (const airline of unique_airlines) {
            airline_txt += airline + ' '
        }
        airlines.innerHTML = airline_txt

        let price = document.createElement('div')
        price.innerHTML = `$${flight.price}`

        // let cost_per_hr_div = document.createElement('div')
        // if (flight._computed) {
        //     const { true_cost, cost_per_hr } = flight._computed
        //     if (cost_per_hr === 0) {
        //         cost_per_hr_div.innerHTML = `True: $${true_cost.toFixed(2)} — Cheapest`
        //         cost_per_hr_div.style.color = '#228b22'
        //     } else {
        //         cost_per_hr_div.innerHTML = `True: $${true_cost.toFixed(2)} — $${cost_per_hr}/hr saved`
        //     }
        // }

        let times = document.createElement('div')
        let starttime = flight.flights[0].departure_airport.time
        let startDT = new Date(starttime.replace(" ", "T"))
        let endtime = flight.flights[flight.flights.length-1].arrival_airport.time
        let endDT = new Date(endtime.replace(" ", "T"))
        let diff = endDT - startDT
        let dayDiff = parseInt(diff / (1000 * 60 * 60 * 24))
        times.innerHTML = `${starttime.split(" ")[1]} - ${endtime.split(" ")[1]}`
        if (dayDiff != 0) {
            if (dayDiff > 0) {
                times.innerHTML += ` (+${dayDiff})`
            } else {
                times.innerHTML += ` (-${dayDiff})`
            }
        }
        
        let duration = document.createElement('div')
        duration.innerHTML = Math.floor(flight.total_duration/60) + ' hours ' + flight.total_duration%60 + ' min'

        let layovers = document.createElement('div')
        layovers.innerHTML = ''
        if (flight.layovers) {
            layovers.innerHTML = `Layover(s): ${flight.layovers.length}`
            if (flight.layovers.length == 1) {
                layovers.style.color = '#ffa500'
            } else {
                layovers.style.color = '#ff3131'
            }
        } else {
            layovers.innerHTML = 'Direct Flight'
            layovers.style.color = '#228b22'
        }

        flight_container.appendChild(logo)
        flight_container.appendChild(airlines)
        flight_container.appendChild(price)
        // flight_container.appendChild(cost_per_hr_div)
        flight_container.appendChild(times)
        flight_container.appendChild(duration)
        flight_container.appendChild(layovers)

        results.appendChild(flight_container)
    })

}
