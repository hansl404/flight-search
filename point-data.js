// Point and mileage valuation logic. Edit this file when airline earning rules change.
const basefare = (price) => {
    let security = 5.6
    let flight_segment = 5.3
    let pec = 4.5
    let tax = (price - security - flight_segment - pec) * 0.075
    return price - tax - security - flight_segment - pec
}

function pointData(data, airline, start, end, price, miles=0) {
    let points = 0
    let points_val = 0
    if (airline == 'Korean Air' || airline == 'Asiana Airlines') {
        const seoulAirports = ['ICN', 'GMP']
        const normStart = seoulAirports.includes(start) ? 'ICN' : start
        const normEnd = seoulAirports.includes(end) ? 'ICN' : end
        if (normStart != 'ICN' && normEnd != 'ICN') {
            points = (data.korean_miles[normStart] || 0) + (data.korean_miles[normEnd] || 0)
        } else if (normEnd == 'ICN' && normStart in data.korean_miles) {
            points = data.korean_miles[normStart]
        } else if (normStart == 'ICN' && normEnd in data.korean_miles) {
            points = data.korean_miles[normEnd]
        } else {
            points = 0
        }
        points_val = points * data.cpp.KE
    } else if (airline == 'United') {
        points = basefare(price) * 0
        points_val = points * data.cpp.UA
    } else if (airline == 'American') {
        points = basefare(price) * 0
        points_val = points * data.cpp.AA
    } else if (airline == 'Air Canada') {
        points = miles * 0.5
        points_val = points * data.cpp.UA
    } else if (airline == 'Alaska') {
        points = miles * 0.3
        points_val = points * data.cpp.AS
    } else if (airline == 'JAL') {
        points = miles * 0.3
        points_val = points * data.cpp.AA
    } else if (airline == 'Cathay Pacific') {
        if (start != 'HKG' && end != 'HKG') {
            points = (data.cathay_miles[start] || 0) + (data.cathay_miles[end] || 0)
        } else if (end == 'HKG' && start in data.cathay_miles) {
            points = data.cathay_miles[start]
        } else if (start == 'HKG' && end in data.cathay_miles) {
            points = data.cathay_miles[end]
        } else {
            points = 0
        }
        points_val = points * data.cpp.CX
    } else {
        return {points:0, points_val:0}
    }
    return {points, points_val}
}

window.pointData = pointData
