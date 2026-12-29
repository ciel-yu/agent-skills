const providers = new Map();

export function registerProvider(name, adapter) {
  providers.set(name, adapter);
}

export function getProvider(name) {
  const provider = providers.get(name);
  if (!provider) {
    throw new Error(`PROVIDER_NOT_REGISTERED:${name}`);
  }
  return provider;
}
