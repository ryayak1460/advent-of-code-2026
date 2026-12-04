var getDistance = program => {
  const pattern = 'roygbv'
  const [, distance] = Array.from(program).reduce(([ahead, travelled], waypoint) => {
    const index = ahead.indexOf(waypoint)
    return [`${ahead.slice(index)}${ahead.slice(0, index)}`, travelled + (index || 6)]
  }, [pattern, 0])

  return distance
}

getDistance('vbrvvbbvvrrbrgrgbvvvogobborbvbrggvvgrvbbvgbbbrrvbvbrgvvbrrbgbvbrovvvvoovvbvgorvvbvgbrbvbbrbrgrrrovvorbgrgbrvbvrrrvvvvrobbvrvborrrvbvrvvvorvrgbrbbbgvobbvvvgbobbggbggrrgbovogogvovogrogrvrgvbogbrgbgvorrboggvvvbvvggvvgggvbvorbrbvbvgbrrrvvbvbbgvvvbvbgbobgbgbvvrgroovrvbgbbrbrgbvvogvrrbgbbrvvvoorrrbbrgrgvggvvoovvgvogvbbgbvrvvvgrrbvbrovogbvvovgbgorbrggbrrbrvbrovbvvbrvorgvvrbgvvvoorbbgrvbbbrbrbbgvrrorvvrrbbbovgvrbvbrgbvbbvrvggrbovgbvvrvvvvovbvvorrrvvggogrbbvgbvovggbbgbrrvgrvvrrbovvrrbvvrvgvorobgvbobgrbggvvvbvgbggbrvvoovgbgvvrgrbvvvrrbborbbororvgvbbrrvvbbogrrvvbvobbrbbrvvbvvovvovbovbrbrgbgvbrgrvovvvvrgorrbgbbrgbbbbgrrbgrorrborvvbovovrbgogbgvbvbrrggrvbrbovrbvvrbrovgbgogvbovrrvrgbgrvvvrbggovbbbobbgogrvoovrgrrbobgvrbbbrvrbogbrrvbrovgggggbrovrbvvrbrrbgbvvbvorvbovgbgrgobobrobvvvgbggvboovrrvvbbbgbrvrbbvbbrbgrrbvvvbgvggoborvbbvboobgbbvbogbrrovoobbgvbrvgvborrgrrvvvbovovobrrbovgrvbrgvvgvvbovrgvobvrrvbrgbobbvvbbrgrorvrobbrbbvogbrvbbbvrgrovbvgvvoobobgogoogbbobggrbvrgvvrgbvvbvbgvbobroobobrbvrvbvrbgggovogvrgrbgrovrrvvbbgrrrgbvgrbobbv')

var getMaximalDistance = (remaining, ahead = 'roygbv', travelled = 0) => {
  const [l, i] = Array.from(new Set(remaining)).reduce((max, l) => (i => max[1] > i ? max : [l, i])(ahead.indexOf(l) || 6), ['', 0])
  const wrap = (s, i) => `${s.slice(i)}${s.slice(0, i)}`
  const kill = (s, l) => (i => `${s.slice(0, i)}${s.slice(i+1)}`)(s.indexOf(l))
  return remaining.length === 0 ? travelled : f(kill(remaining, l), wrap(ahead, i), travelled + i)
}
