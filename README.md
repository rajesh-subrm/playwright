# Instructions

## Pre-Requisite

Node version 24. Playwright framework is developed in Node version 24.22.3

Extract `playwright.zip` (for example, to `C:\playwright`), then open Command Prompt in the extracted folder.

## Run Playwright Tests

`npm ci` Installs all dependencies

`set ADMIN_USERNAME=admin`  set environment variable

`set ADMIN_PASSWORD=password` set environment variable

`npx playwright test tests`  Run all tests in tests folder

`npx playwright test --project=UI`  Run all tests in project UI

`npx playwright test --project=API`  Run all tests in project API

`npx playwright test add-room.spec.ts --project=API` Run add-room test in API project

`npx playwright test single-room-booking.spec.ts --project=UI` Run single-room-booking test in API UI

## Playwright Configuration

API and UI Urls are configured in playwright.config.ts

baseURL: 'http://localhost:3003'

authBaseURL = 'http://localhost:3004'

bookBaseURL = 'http://localhost:3000'

## Test Strategy

| Type | Test | Details |
|---|---|---|
| UI | authentication.spec.ts | Admin Page authentication |
| UI | admin-rooms.spec.ts | Admin Page access using storage state auth |
| UI | single-room-booking.spec.ts | Guest facing workflow selecting date, room and Reservation |
| API | login.spec.ts | Login to auth API to obtain token |
| API | logout.spec.ts | Logout and validate token |
| API | validate.spec.ts | Token Validation |
| API | book-room.spec.ts | Create booking, Validate booking and Delete booking |
| API | add-room.spec.ts | Add room, Validate added room and Delete room |

Other test cases are defined in TestCases.xlsx

## Test Data

Test data is in test-data folder. It contains data used in request body and form in UI.

## Test Isolation

Each test script file is independent of each other

## Improvements

Currently, I made sure test can be run as suite: tests , project API and UI

Individual tests can also be run

If I had more time,I would add more test cases.

## Bugs Found

Create room in UI http://localhost:3003/admin/rooms
Get the roomid of newly created room
Get details of the room with id:  GET http://localhost:3003/ui-api/room/44
Delete the room from UI http://localhost:3003/admin/rooms
GET http://localhost:3003/ui-api/room/44  I was expecting 404 but it hangs without any response and returns 500

Branding page Logo needs full path to image for update to be successful.

Checkin date is different format: 22/12/2026 . Dates saved is 2026-12-22

http://localhost:3005/report/ has title with name and room number
http://localhost:3005/report/1 has title Unavailable

