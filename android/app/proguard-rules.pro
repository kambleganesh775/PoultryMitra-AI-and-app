# Keep Capacitor plugin classes and annotations intact under R8/ProGuard
-keep class com.poultrymitra.ai.SecureConfigPlugin { *; }
-keep class com.poultrymitra.ai.MainActivity { *; }
-keepattributes *Annotation*
