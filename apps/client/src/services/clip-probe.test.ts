import { describe, expect, it } from 'vitest';
import { probeClips } from './clip-probe.ts';

const reply = (status: number, type: string) => Promise.resolve(new Response(null, { status, headers: { 'content-type': type } }));

describe('probeClips', () => {
  it('marks a clip missing only when the server says so', async () => {
    const probe = probeClips(((url: string) => {
      if (url.includes('cin_angel_intro')) return reply(404, 'text/plain');
      if (url.includes('cin_home_door_felix')) return reply(200, 'text/html'); // a page, not the video
      if (url.includes('seq6_two_keys')) return Promise.reject(new Error('offline'));
      return reply(200, 'video/mp4');
    }) as typeof fetch);
    await new Promise((r) => setTimeout(r, 0));
    expect(probe.missing('cin_angel_intro')).toBe(true);
    expect(probe.missing('cin_home_door_felix')).toBe(true);
    expect(probe.missing('seq6_two_keys')).toBe(false);
    expect(probe.missing('cin_gartner_confession')).toBe(false);
  });
});
