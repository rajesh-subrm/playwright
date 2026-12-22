import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';

test.describe.serial('room lifecycle', () => {
  const roomsUrl = '/ui-api/room';

  test('create, get, and delete a room', async ({ request }) => {
    const loginToken = process.env.TOKEN;
    if (!loginToken) {
      throw new Error('TOKEN is missing; run the API login setup first.');
    }
    const token = loginToken;
    const roomData = JSON.parse(
      await readFile(resolve(__dirname, '..', '..', '..', 'test-data', 'room-data.json'), 'utf8'),
    );

    const response = await request.post(roomsUrl, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` },
      data: roomData,
    });
    await expect(response).toBeOK();
    expect(await response.json()).toMatchObject({ success: true });

    const roomsResponse = await request.get(roomsUrl);
    await expect(roomsResponse).toBeOK();
    const { rooms } = await roomsResponse.json();
    const matches = rooms.filter((room) => room.roomName === roomData.roomName);
    expect(matches, 'Expected exactly one room with the requested room name').toHaveLength(1);
    const roomId = matches[0].roomid;

    const getResponse = await request.get(`${roomsUrl}/${roomId}`);
    await expect(getResponse).toBeOK();
    expect(await getResponse.json()).toMatchObject({
      ...roomData,
      roomid: roomId,
      roomPrice: roomData.roomPrice,
    });

    const deleteResponse = await request.delete(`${roomsUrl}/${roomId}`, {
      headers: { Authorization: `Bearer ${token}`, Cookie: `token=${token}` },
    });
    await expect(deleteResponse).toBeOK();
  });
});
