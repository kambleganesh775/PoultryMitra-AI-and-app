package com.poultrymitra.ai;

import android.os.Handler;
import android.os.Looper;
import android.webkit.WebView;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

@CapacitorPlugin(name = "SecureConfig")
public class SecureConfigPlugin extends Plugin {
    private boolean isAuthorizedOrigin(String url) {
        if (url == null) return false;
        return url.startsWith("https://localhost") || url.startsWith("http://localhost");
    }

    private String decodeNativeKey() {
        String pkg = getContext() != null ? getContext().getPackageName() : "";
        if (!"com.poultrymitra.ai".equals(pkg)) {
            return "";
        }

        int[] d1 = BuildConfig.PM_S1_D;
        int[] m1 = BuildConfig.PM_S1_M;
        int[] d2 = BuildConfig.PM_S2_D;
        int[] m2 = BuildConfig.PM_S2_M;
        if (d1 == null || m1 == null || d2 == null || m2 == null) return "";
        if (d1.length != m1.length || d2.length != m2.length) return "";

        int totalLen = d1.length + d2.length;
        if (totalLen == 0) return "";

        byte[] pkgSalt = pkg.getBytes(StandardCharsets.UTF_8);
        byte[] out = new byte[totalLen];
        try {
            for (int i = 0; i < totalLen; i++) {
                int rotated = (i < d1.length) ? (d1[i] & 0xFF) : (d2[i - d1.length] & 0xFF);
                int mask = (i < m1.length) ? (m1[i] & 0xFF) : (m2[i - m1.length] & 0xFF);
                int rot = (i % 5) + 1;
                int unrotated = ((rotated >>> rot) | (rotated << (8 - rot))) & 0xFF;
                int salt = pkgSalt[i % pkgSalt.length] & 0xFF;
                out[i] = (byte) (unrotated ^ mask ^ salt);
            }
            return new String(out, StandardCharsets.UTF_8);
        } finally {
            Arrays.fill(out, (byte) 0);
        }
    }

    @PluginMethod
    public void getApiKey(PluginCall call) {
        new Handler(Looper.getMainLooper()).post(() -> {
            WebView webView = getBridge() != null ? getBridge().getWebView() : null;
            String currentUrl = webView != null ? webView.getUrl() : null;
            if (!isAuthorizedOrigin(currentUrl)) {
                call.reject("Unauthorized origin");
                return;
            }
            JSObject ret = new JSObject();
            ret.put("apiKey", decodeNativeKey());
            call.resolve(ret);
        });
    }
}
