import { request, poll, firstUrl, errorText, ProviderError } from '../util.mjs';

// ImagineArt: submit a generation, then poll its status until the image is ready.
export default {
  id: 'imagineart', name: 'ImagineArt 2.0', maker: 'ImagineArt', region: 'global',
  keys: ['IMAGINE_API_KEY'], signup: 'https://platform.imagine.art/docs',
  models: ['imagineart-2.0', 'imagineart-1.5-pro', 'z-image-turbo'], defaultModel: 'imagineart-2.0',
  strengths: 'One key for ImagineArt image models, handy for scene stills.',
  async generate({ prompt, aspect, model }, { key, signal, fetch }) {
    // The caller slices prompts at 4000 chars; ImagineArt caps them at 2000.
    if (prompt.length > 2000) throw new ProviderError(this.name, `prompt is ${prompt.length} chars, ImagineArt accepts at most 2000`);
    const headers = { authorization: `Bearer ${key('IMAGINE_API_KEY')}` };
    const submitted = await request(this.name, 'https://api.imagine.art/v1/image/generate', {
      method: 'POST', signal, fetch, headers,
      json: { model, input: { prompt, aspect_ratio: aspect } }
    });
    const id = submitted.data?.id;
    if (!id) throw new ProviderError(this.name, 'no generation id in response');
    const done = await poll(this.name, async () => {
      let r;
      try {
        r = await request(this.name, `https://api.imagine.art/v1/generations/${encodeURIComponent(id)}/status`, { signal, fetch, headers });
      } catch (err) {
        // Polls count toward the rate limit; a 429 here means wait for the
        // next poll, not abandon a generation that is already submitted.
        if (err.status === 429) return undefined;
        throw err;
      }
      const status = r.data?.status?.toLowerCase();
      if (status === 'completed') return r;
      if (status === 'failed') throw new ProviderError(this.name, errorText(r.data?.error ?? r.data?.message ?? r.message) || 'generation failed');
    }, { signal });
    const url = firstUrl(done.data?.images) || done.data?.url;
    if (!url) throw new ProviderError(this.name, 'no image in response');
    return { url };
  }
};
