// backend.js
const express = require("express");
const path = require("path");
const fetch = require("node-fetch");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Statische Dateien (HTML, CSS, JS)
app.use(express.static(__dirname));

// Route für GUI2.html
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "GUI.html"));
});

// API Route
app.post("/api/youtube-search", express.json(), async (req, res) => {
    const filters = req.body;
    const creators = await fetchFilteredYouTubeCreators(filters);
    res.json({ creators });
});

// Server starten
app.listen(PORT, () => {
    console.log(`Servers running at: http://localhost:${PORT}`);
});


async function fetchFilteredYouTubeCreators(filters = {}) {
    const maxResults = 12;

    
    const query = filters.location
        ? `${filters.query || ""} ${filters.location} youtuber`
        : filters.query || "beauty skincare";

    
    const searchUrl = `https://www.googleapis.com/youtube/v3/search?` +
        new URLSearchParams({
            part: "snippet",
            type: "channel",
            q: query,
            maxResults: maxResults,
            key: process.env.YT_API_KEY
        });

    const searchRes = await fetch(searchUrl);
    const searchData = await searchRes.json();

    if (!searchData.items || searchData.items.length === 0) {
        return [];
    }

    const channelIds = searchData.items.map(item => item.id.channelId);

    const statsUrl = `https://www.googleapis.com/youtube/v3/channels?` +
        new URLSearchParams({
            part: "snippet,statistics",
            id: channelIds.join(","),
            key: process.env.YT_API_KEY
        });

    const statsRes = await fetch(statsUrl);
    const statsData = await statsRes.json();

    const filtered = statsData.items.filter(channel => {
        const title = channel.snippet.title?.toLowerCase() || "";
        const desc = channel.snippet.description?.toLowerCase() || "";

        const subs = Number(channel.statistics.subscriberCount || 0);
        const views = Number(channel.statistics.viewCount || 0);
        const videos = Number(channel.statistics.videoCount || 0);

    
        const location = filters.location?.toLowerCase() || "";
        const locationMatch = location
            ? (title.includes(location) || desc.includes(location))
            : true;

        return (
            locationMatch &&
            subs >= (filters.minSubs || 0) &&
            subs <= (filters.maxSubs || Infinity) &&
            views >= (filters.minViews || 0) &&
            videos >= (filters.minVideos || 0)
        );
    });

    return filtered.map(c => ({
        id: c.id,
        name: c.snippet.title,
        description: c.snippet.description,
        subscribers: c.statistics.subscriberCount,
        views: c.statistics.viewCount,
        videos: c.statistics.videoCount,
        thumbnail: c.snippet.thumbnails.high?.url || c.snippet.thumbnails.default?.url
    }));
}

module.exports = app;
