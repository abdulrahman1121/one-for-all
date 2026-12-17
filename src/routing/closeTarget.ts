// React Router gives the very first entry of a tab's history the key "default".
// If the card is that first entry (someone opened a shared link), there is nothing in
// this app to go back to, and navigate(-1) would leave the site. Everything else was
// reached by a click inside the app, so going back returns to the page they were on.
export function closeTarget(locationKey: string): 'back' | 'home' {
  return locationKey === '' || locationKey === 'default' ? 'home' : 'back'
}
