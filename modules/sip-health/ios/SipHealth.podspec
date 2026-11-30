Pod::Spec.new do |s|
  s.name           = 'SipHealth'
  s.version        = '1.0.0'
  s.summary        = 'Writes the water logged in Sip to Apple Health'
  s.license        = 'MIT'
  s.author         = 'Sip'
  s.homepage       = 'https://teja788.github.io/water_reminder/'
  s.platforms      = { :ios => '16.4' }
  s.swift_version  = '5.9'
  s.source         = { git: '' }
  s.static_framework = true
  s.dependency 'ExpoModulesCore'
  s.frameworks     = 'HealthKit'
  s.source_files   = '**/*.swift'
end
