# Nmap Field Station

An independent beginner lab set at Echo Ridge Observatory. Learners reconstruct TCP exchanges, compare TCP and UDP observations, read service and script results, and file an application-support handover. The 14 dispatches each have four original questions with individually captioned animated frames and a configurable field ticket. All services, traces, commands and results shown in the simulator are local fixtures.

## Launch and publish

Open `index.html` in a modern browser. For GitHub Pages, put these files together in the publishing directory or a subfolder of it.

- `index.html`
- `station.css`
- `missions.js`
- `fieldwork.js`
- `theatre.js`
- `station.js`
- `STUDENT-GUIDE.txt`

The app has no build step, remote assets, accounts or API requirements. Keep `INSTRUCTOR-ANSWER-KEY.txt` in the instructor copy to withhold the key from the published site. Browser-side scoring is for practice.

## Teaching notes

Use the packet diagrams to explain what the observer measured. Students can scrub the three frames of each question and compare the station records, including when reduced motion is enabled. Ticket settings select from supplied observations. Unrecorded combinations are labelled in the preview. Each completed ticket is saved locally in the same browser profile and site address. Students can export a named PNG certificate and a TXT field report at completion. Review the final written handover manually.

## Background reading

The topic selection was inspired by [TryHackMe’s Nmap room](https://tryhackme.com/room/furthernmap). Echo Ridge uses original scenarios, diagrams, questions and fixtures. Technical references include the official Nmap guides to [port states](https://nmap.org/book/man-port-scanning-basics.html), [scan techniques](https://nmap.org/book/man-port-scanning-techniques.html), [host discovery](https://nmap.org/book/man-host-discovery.html), [service detection](https://nmap.org/book/man-version-detection.html) and [output formats](https://nmap.org/book/man-output.html).
