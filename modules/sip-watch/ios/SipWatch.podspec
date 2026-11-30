Pod::Spec.new do |s|
  s.name           = 'SipWatch'
  s.version        = '1.0.0'
  s.summary        = 'Drinks from the Sip Apple Watch app, and today\'s progress back to it'
  s.license        = 'MIT'
  s.author         = 'Sip'
  s.homepage       = 'https://teja788.github.io/water_reminder/'
  s.platforms      = { :ios => '16.4' }
  s.swift_version  = '5.9'
  s.source         = { git: '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks     = 'WatchConnectivity'
  s.source_files   = '**/*.swift'
end
