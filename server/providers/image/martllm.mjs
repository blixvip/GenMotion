import { request, dataUrlToImage, ProviderError } from '../util.mjs';

// MartLLM: one key for many image models (Nano Banana, FLUX, Seedream...), OpenAI-style
// /v1/images/generations. The picture comes back in the same reply, as base64 when asked for.
export default {
  id: 'martllm', name: 'MartLLM (any model)', maker: 'MartLLM', region: 'global',
  keys: ['MARTLLM_API_KEY'], signup: 'https://martllm.com/docs/media?ref=agent:genmotion',
  models: ['google/nano-banana-2', 'black-forest-labs/flux-3-1-text-to-image', 'bytedance/seedream-v5-5'],
  defaultModel: 'google/nano-banana-2', freeModel: true,
  strengths: 'One key, many image models. Type any MartLLM model id.',
  async generate({ prompt, aspect, model }, { key, signal, fetch }) {
    const data = await request(this.name, 'https://api.martllm.com/v1/images/generations', {
      method: 'POST', signal, fetch, timeout: 300_000, headers: { authorization: `Bearer ${key('MARTLLM_API_KEY')}` },
      json: { model, prompt, aspect_ratio: aspect, n: 1, response_format: 'b64_json' }
    });
    const b64 = data.data?.[0]?.b64_json;
    if (!b64) throw new ProviderError(this.name, 'no image in response');
    return dataUrlToImage(b64);
  }
};
