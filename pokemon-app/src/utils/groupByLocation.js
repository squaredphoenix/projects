function groupGamesByLocation(games) {
    const locationMap = {};

    for (const [game, data] of Object.entries(games)) {
        if (data.location) {
            if (!locationMap[data.location]) {
                locationMap[data.location] = [];
            }
            locationMap[data.location].push(game);
        }
    }

    return locationMap;
}

export default groupGamesByLocation;
