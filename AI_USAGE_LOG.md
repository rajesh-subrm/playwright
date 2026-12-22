# AI Usage
Github Copilot and model GPT Luna 6
## Created test workflow for booking
Add test test-booking.spec.ts in test\ui
Goto http://localhost:3003/ , Check In date and Check Out label date from test-data\single-room-data.json and then click on Check Availability Button Wait for page to load
Click on Book now button corresponding to class 'card-title' whose value is Single
Wait for page to load and click Reserve now
Add FirstName,LastName,Email and Phobe text fiels from test-data\single-room-data.json and Click reserver now
Validate Booking Confirmed with dates from test-data\single-room-data.json

Test generated is available in AI-test\test-booking.spec.ts

I used it as reference to create single-room-booking.spec.ts

## Created API test login to get token

Add test test-login.spec.ts api test case in tests/api/auth
api end point http://localhost:3004/auth/login
POST request with request body {username: "abc", password: "xyz"}
Capture the token in response in a variable and print it out

Test generated is available in AI-test\test-login.spec.ts

I used it as reference to create login.spec.ts

The generated test case checked for token in response body, which was not required.I removed response body check and used env variables for username and password.

## Used AI for general purpose debug
In authentication.spec.ts, wait for admin.json file to be generated
expect((await stat(authFile)).isFile()).toBe(true);

In book-room.spec.ts, auth with Bearer token was failing. Suggested adding
Cookie: `token=${token}









