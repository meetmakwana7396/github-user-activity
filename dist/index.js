#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const https_1 = __importDefault(require("https"));
function fetchGithubEvents(username) {
    const url = `https://api.github.com/users/${username}/events`;
    const options = {
        headers: {
            "User-Agent": "github-activity-cli",
            Accept: "application/vnd.github+json",
        },
    };
    https_1.default
        .get(url, options, (res) => {
        let data = "";
        if (res.statusCode === 404) {
            console.log("❌ User not found. Please check the username.");
            res.resume();
            return;
        }
        if (res.statusCode !== 200) {
            console.log(`❌ Failed to fetch activity. Status: ${res.statusCode}`);
            res.resume();
            return;
        }
        res.on("data", (chunk) => {
            data += chunk;
        });
        res.on("end", () => {
            try {
                const events = JSON.parse(data);
                if (!events.length) {
                    console.log("No recent activity found.");
                    return;
                }
                for (const event of events) {
                    console.log("- " + formatEvent(event));
                }
            }
            catch (error) {
                console.log("❌ Error parsing GitHub response.");
            }
        });
    })
        .on("error", () => {
        console.log("❌ Network error. Please check your internet connection.");
    });
}
function formatEvent(event) {
    const repo = event.repo?.name ?? "unknown repo";
    switch (event.type) {
        case "PushEvent": {
            return `Pushed commit to ${repo}`;
        }
        case "IssuesEvent": {
            const action = event.payload?.action;
            return `${capitalize(action)} an issue in ${repo}`;
        }
        case "IssueCommentEvent": {
            const action = event.payload?.action;
            return `${capitalize(action)} an issue comment in ${repo}`;
        }
        case "PullRequestEvent": {
            const action = event.payload?.action;
            return `${capitalize(action)} a pull request in ${repo}`;
        }
        case "WatchEvent": {
            return `Starred ${repo}`;
        }
        case "ForkEvent": {
            return `Forked ${repo}`;
        }
        case "CreateEvent": {
            const refType = event.payload?.ref_type ?? "something";
            return `Created ${refType} in ${repo}`;
        }
        case "DeleteEvent": {
            const refType = event.payload?.ref_type ?? "something";
            return `Deleted ${refType} in ${repo}`;
        }
        default:
            return `${event.type} in ${repo}`;
    }
}
function capitalize(value) {
    if (!value)
        return "";
    return value.charAt(0).toUpperCase() + value.slice(1);
}
const username = process.argv[2];
if (!username) {
    console.error("Please provide a username");
    process.exit(1);
}
fetchGithubEvents(username);
//# sourceMappingURL=index.js.map