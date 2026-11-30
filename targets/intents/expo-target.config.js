/** App Intents extension: Siri / Shortcuts / Spotlight / Action Button "Log water in Sip". */
/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = () => ({
  type: 'app-intent',
  name: 'SipIntents',
  bundleIdentifier: '.intents',
  deploymentTarget: '17.0',
  entitlements: { 'com.apple.security.application-groups': ['group.com.teja788.waterreminder'] },
});
