/** Control Center button (iOS 18+). Separate from expo-widgets' Home Screen widget target. */
/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = () => ({
  type: 'widget',
  name: 'SipControls',
  bundleIdentifier: '.controls',
  deploymentTarget: '18.0',
  entitlements: { 'com.apple.security.application-groups': ['group.com.teja788.waterreminder'] },
});
