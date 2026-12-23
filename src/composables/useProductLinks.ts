export function useProductLinks() {
  const { public: config } = useRuntimeConfig()
  return [
    { name: 'buki', label: 'Buki', url: config.bukiUrl },
    { name: 'movi', label: 'Movi', url: config.moviUrl }
  ]
}
