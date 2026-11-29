/**
 * Sip for Apple Watch (pure SwiftUI, built by @bacons/apple-targets): today's water and a
 * one-tap "+cup", synced with the phone over WatchConnectivity (phone side:
 * modules/sip-watch). Everything in this folder except Info.plist and this file is compiled
 * or bundled into the Watch app: keep notes and scripts elsewhere.
 * @type {import('@bacons/apple-targets/app.plugin').ConfigFunction}
 */
module.exports = () => ({
  type: 'watch',
  name: 'SipWatchApp',
  displayName: 'Sip',
  bundleIdentifier: '.watchkitapp',
  deploymentTarget: '9.0',
  icon: '../../assets/icon.png',
});
